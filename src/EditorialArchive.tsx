import { MotionConfig } from 'motion/react';
import ArchiveSection from './components/ArchiveSection';
import JournalSection from './components/JournalSection';
import EditionsSection from './components/EditionsSection';

const redirects: Record<string, string> = {
  home: '/', stories: '/work', archive: '/archive', journal: '/journal',
  experience: '/services', editions: '/editions', book: '/contact'
};

export default function EditorialArchive({ initialSection }: { initialSection: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="studio-legacy">
        {initialSection === 'archive' ? <ArchiveSection /> : initialSection === 'editions' ? <EditionsSection /> :
          <JournalSection setActiveTab={section => location.assign(redirects[section] ?? '/')} />}
      </div>
    </MotionConfig>
  );
}
