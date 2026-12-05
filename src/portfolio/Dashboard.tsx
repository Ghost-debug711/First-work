import { useEffect, useState } from 'react';
import { api } from './api';
import { categories, type Content, type Enquiry } from './types';

type Collection = 'work' | 'videos' | 'services' | 'reviews';
type Tab = Collection | 'about' | 'enquiries';
type Item = Content[Collection][number];
type Login = { configured: boolean; signedIn: boolean };

const tabs: { value: Tab; label: string }[] = [
  { value: 'work', label: 'Photos' }, { value: 'videos', label: 'Videos' },
  { value: 'services', label: 'Packages and prices' }, { value: 'reviews', label: 'Reviews' },
  { value: 'about', label: 'Studio story' }, { value: 'enquiries', label: 'Enquiries' }
];
function fields(item: Item | null) {
  return item as (Partial<Content['work'][number] & Content['videos'][number] & Content['services'][number] & Content['reviews'][number]>) | null;
}

export default function Dashboard({ onContentChange }: { onContentChange: (content: Content) => void }) {
  const [session, setSession] = useState<Login | null>(null);
  const [content, setContent] = useState<Content | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [tab, setTab] = useState<Tab>('work');
  const [item, setItem] = useState<Item | null>(null);
  const [formVersion, setFormVersion] = useState(0);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [busy, setBusy] = useState(false);

  function inform(text: string, error = false) { setMessage(text); setIsError(error); }

  useEffect(() => {
    const controller = new AbortController();
    api<Login>('/api/admin/session', { signal: controller.signal }).then(setSession).catch(error => {
      if (!controller.signal.aborted) { setMessage(error.message); setIsError(true); }
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!session?.signedIn) return;
    const controller = new AbortController();
    Promise.all([
      api<Content>('/api/content', { signal: controller.signal }),
      api<Enquiry[]>('/api/admin/enquiries', { signal: controller.signal })
    ]).then(([nextContent, nextEnquiries]) => { setContent(nextContent); setEnquiries(nextEnquiries); }).catch(error => {
      if (!controller.signal.aborted) { setMessage(error.message); setIsError(true); }
    });
    return () => controller.abort();
  }, [session?.signedIn]);

  async function perform(task: () => Promise<void>) {
    setBusy(true);
    inform('');
    try { await task(); }
    catch (error) { inform(error instanceof Error ? error.message : 'The action failed.', true); }
    finally { setBusy(false); }
  }

  function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = new FormData(form).get('password');
    void perform(async () => {
      try {
        await api('/api/admin/login', { method: 'POST', body: JSON.stringify({ password }) });
        setSession({ configured: true, signedIn: true });
      } finally { form.reset(); }
    });
  }

  function signOut() {
    void perform(async () => {
      await api('/api/admin/logout', { method: 'POST' });
      setSession({ configured: true, signedIn: false });
      setContent(null);
      setEnquiries([]);
      setItem(null);
      setTab('work');
    });
  }

  function refreshContent(next: Content) {
    setContent(next);
    onContentChange(next);
  }
  function edit(next: Item | null) {
    setItem(next);
    setFormVersion(version => version + 1);
  }
  function saveEntry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (tab === 'enquiries') return;
    const formData = new FormData(event.currentTarget);
    const collection = tab;
    const existing = fields(item);
    const itemId = item?.id;
    void perform(async () => {
      if (collection === 'about') {
        refreshContent(await api<Content>('/api/admin/about', {
          method: 'PUT', body: JSON.stringify({ about: formData.get('about') })
        }));
        inform('Studio story saved.');
        return;
      }

      const details: Record<string, unknown> = Object.fromEntries(formData);
      delete details.file;
      let uploaded = '';
      if (collection === 'work' || collection === 'videos') {
        const file = formData.get('file');
        if (file instanceof File && file.size) {
          if (file.size > 24 * 1024 * 1024) throw new Error('Choose a file smaller than 24 MB.');
          const upload = await api<{ asset: string }>('/api/admin/media', {
            method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: file
          });
          uploaded = upload.asset;
        }
        details.asset = uploaded || existing?.asset;
        if (!details.asset) throw new Error('Choose a file to publish.');
      }
      if (collection === 'work') details.featured = formData.has('featured');
      if (collection === 'services') {
        const amount = String(formData.get('from') ?? '').trim();
        details.from = amount ? Number(amount) : null;
      }

      try {
        const endpoint = '/api/admin/content/' + collection + (itemId ? '/' + encodeURIComponent(itemId) : '');
        refreshContent(await api<Content>(endpoint, { method: itemId ? 'PUT' : 'POST', body: JSON.stringify(details) }));
      } catch (error) {
        if (uploaded) await api('/api/admin/media/' + encodeURIComponent(uploaded.split('/').pop() ?? ''), { method: 'DELETE' }).catch(() => {});
        throw error;
      }
      edit(null);
      inform('Saved and published.');
    });
  }

  function removeEntry(collection: Collection, entry: Item) {
    if (!window.confirm('Delete this published entry?')) return;
    void perform(async () => {
      const next = await api<Content>('/api/admin/content/' + collection + '/' + encodeURIComponent(entry.id), { method: 'DELETE' });
      refreshContent(next);
      if (item?.id === entry.id) edit(null);
      inform('Entry deleted.');
    });
  }

  function removeEnquiry(enquiry: Enquiry) {
    if (!window.confirm('Delete this enquiry from the studio inbox?')) return;
    void perform(async () => {
      await api('/api/admin/enquiries/' + encodeURIComponent(enquiry.id), { method: 'DELETE' });
      setEnquiries(previous => previous.filter(entry => entry.id !== enquiry.id));
      inform('Enquiry deleted.');
    });
  }

  const values = fields(item);
  const status = <p role={isError ? 'alert' : 'status'} className="studio-form-status">{message}</p>;
  return <section className="studio-shell studio-admin studio-page-section">
    <header className="studio-admin-bar"><div><p className="studio-kicker">Private</p><h1>Studio dashboard.</h1></div>
      {session?.signedIn && <button className="studio-admin-action" type="button" disabled={busy} onClick={signOut}>Sign out</button>}
    </header>
    {!session ? <>{!message && <p>Loading owner sign-in…</p>}{status}</> : !session.configured ? (
      <p className="studio-empty">Owner sign-in has yet to be configured.</p>
    ) : !session.signedIn ? (
      <form className="studio-form" onSubmit={signIn}>
        <label>Owner password<input type="password" name="password" autoComplete="current-password" required maxLength={256} /></label>
        <button className="studio-button" disabled={busy} type="submit">{busy ? 'Signing in…' : 'Sign in'}</button>{status}
      </form>
    ) : !content ? <>{!message && <p>Loading studio content…</p>}{status}</> : <>
      <div className="studio-filters" aria-label="Studio sections">
        {tabs.map(option => <button key={option.value} type="button" disabled={busy} aria-pressed={tab === option.value} onClick={() => { setTab(option.value); edit(null); inform(''); }}>{option.label}</button>)}
      </div>
      {status}
      {tab === 'enquiries' ? <>
        <h2>Booking enquiries</h2>
        {!enquiries.length ? <p className="studio-empty">No enquiries received yet.</p> : <ul className="studio-admin-list">
          {enquiries.map(enquiry => <li className="studio-enquiry" key={enquiry.id}>
            <div><h3>{enquiry.name}</h3><a href={'mailto:' + enquiry.email}>{enquiry.email}</a>
              <p>{content.services.find(service => service.id === enquiry.service)?.title ?? enquiry.service} · {new Date(enquiry.receivedAt).toLocaleDateString()}</p>
              {enquiry.date && <p>Preferred date <time dateTime={enquiry.date}>{enquiry.date}</time></p>}
              {enquiry.location && <p>Location {enquiry.location}</p>}<p>{enquiry.message}</p>
            </div>
            <button type="button" className="studio-admin-action" disabled={busy} onClick={() => removeEnquiry(enquiry)}>Delete</button>
          </li>)}
        </ul>}
      </> : <>
        {tab !== 'about' && <>
          <ul className="studio-admin-list">{content[tab].map(entry => <li key={entry.id}>
            <span>{'title' in entry ? entry.title : entry.name}</span>
            <span><button type="button" disabled={busy} className="studio-admin-action" onClick={() => edit(entry)}>Edit</button>
            <button type="button" disabled={busy} className="studio-admin-action" onClick={() => removeEntry(tab, entry)}>Delete</button></span>
          </li>)}</ul>
          <div className="studio-admin-bar"><h2>{item ? 'Edit entry' : 'Add entry'}</h2>
            {item && <button className="studio-admin-action" disabled={busy} type="button" onClick={() => edit(null)}>Cancel edit</button>}
          </div>
        </>}
        <form className="studio-form" key={tab + '-' + formVersion} onSubmit={saveEntry}>
          {tab === 'about' ? <label>Studio story<textarea name="about" defaultValue={content.about} rows={8} required maxLength={7000} /></label> : <>
            {tab === 'reviews' ? <>
              <label>Client name<input name="name" defaultValue={values?.name} required maxLength={100} /></label>
              <label>Approved testimonial<textarea name="quote" defaultValue={values?.quote} required rows={4} maxLength={1800} /></label>
            </> : <>
              <label>Title<input name="title" defaultValue={values?.title} required maxLength={120} /></label>
              <label>{tab === 'videos' ? 'Description or transcript' : 'Description'}<textarea name="description" defaultValue={values?.description} required rows={4} maxLength={3000} /></label>
            </>}
            {tab !== 'videos' && <label>Category<select name="category" defaultValue={values?.category ?? categories[0]}>{categories.map(category => <option key={category}>{category}</option>)}</select></label>}
            {(tab === 'work' || tab === 'videos') && <label>{item ? 'Replace media (optional)' : 'Upload media'}<input name="file" type="file" required={!item} accept={tab === 'videos' ? 'video/mp4' : 'image/jpeg,image/png,image/webp'} /></label>}
            {tab === 'work' && <>
              <label>Image description<input name="alt" defaultValue={values?.alt} required maxLength={240} /></label>
              <label>Credit<input name="credit" defaultValue={values?.credit} maxLength={140} /></label>
              <label className="studio-checkbox"><input type="checkbox" name="featured" defaultChecked={values?.featured} /> Feature on Home</label>
            </>}
            {tab === 'services' && <>
              <label>What’s included<textarea name="included" defaultValue={values?.included} required rows={3} maxLength={1500} /></label>
              <div className="studio-fields"><label>Starting price<input name="from" type="number" min="0" max="100000000" step="0.01" defaultValue={values?.from ?? ''} /></label>
                <label>Currency<select name="currency" defaultValue={values?.currency ?? 'NGN'}>{['NGN', 'USD', 'GBP', 'EUR'].map(code => <option key={code}>{code}</option>)}</select></label></div>
            </>}
          </>}
          <button type="submit" className="studio-button" disabled={busy}>{busy ? 'Saving…' : tab === 'about' ? 'Save story' : 'Save and publish'}</button>
        </form>
      </>}
    </>}
  </section>;
}
