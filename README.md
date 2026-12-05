# C_OBA Studio

A photography and creator portfolio with public booking enquiries and a private owner dashboard.

## Run locally

Requires Node.js 22 or later. From the repository directory, run:

```sh
npm install
npm run lint
npm run build
npm start
```

Open http://127.0.0.1:3000. Use the Node server for booking and the dashboard. The Vite-only preview renders the public interface and reference content.

## Configure the studio owner

Set COBA_ADMIN_PASSWORD_HASH to a salt and scrypt hash in the format 32 hexadecimal characters, a colon, then 128 hexadecimal characters. Use a unique random password and the hosting platform's secret manager. The owner password should never be pasted into a chat, a GitHub file, or a command argument.

On Windows, run .\server\New-OwnerHash.ps1 from an interactive PowerShell session to enter the owner password at a masked prompt and print the value to store as the server secret. Keep this value private. The server boots with sign-in disabled until this secret is configured.

## Production

Run npm run build before starting the Node application. Set COBA_ORIGIN to the exact public HTTPS origin and HOST and PORT to the bind address and port required by your hosting provider. Configure COBA_DATA_DIR as an owner-restricted persistent volume outside the public directory. Run one Node instance against that volume. Back up the volume and restrict access because it contains contact details. Cookie sessions expire after eight hours or when the process restarts.

The form records real enquiries in the owner's inbox. It does not send an email or reserve a date. The owner can respond directly using the address supplied, and remove enquiries from the dashboard. There is no online payment. Edition selections in the previous catalogue can still be downloaded.

From the dashboard the owner can upload and publish JPEG, PNG, WebP or MP4 files up to 24 MB, edit and delete published entries, and manage packages, rates, approved reviews and the studio story. Include a transcript or equivalent description for spoken videos. Static reference content in src/portfolio/content.json is seed content. Replace credited reference imagery with authorised client or studio photographs before presenting it as commissioned work.

Original AI Studio project: https://ai.studio/apps/7cb902dc-f3ce-422e-b4ab-34638af046eb. A static deployment alone does not run the booking or private dashboard services.

