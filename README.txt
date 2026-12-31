RASM 360 VOICE STUDIO — HYBRID EDITION

CONTENTS
- index.html: responsive frontend with offline browser speech and online AI mode.
- server.js: secure Node/Express API proxy for Google Cloud Text-to-Speech.
- package.json: server dependencies.

IMPORTANT
The offline mode works directly in a modern browser using voices installed on the device.
Online AI mode and MP3 export require the Node server and Google Cloud setup. The cloud credentials must NEVER be placed in index.html or exposed to the browser.

GOOGLE CLOUD SETUP
1. Create/select a Google Cloud project.
2. Enable billing and the Cloud Text-to-Speech API.
3. Create a service account with permission to use Text-to-Speech; create/download its JSON key only for server-side use (or preferably use Application Default Credentials on your hosting platform).
4. Install Node.js 20 or newer on the server.
5. In this folder run: npm install
6. Configure server credentials:
   Linux/macOS: export GOOGLE_APPLICATION_CREDENTIALS="/secure/path/service-account.json"
   Windows PowerShell: $env:GOOGLE_APPLICATION_CREDENTIALS="C:\secure\path\service-account.json"
7. Start: npm start
8. Open http://localhost:3000

DEPLOYMENT
Deploy the whole folder to a Node.js hosting service that supports environment variables and HTTPS. Set GOOGLE_APPLICATION_CREDENTIALS securely, or attach a service account using the host's identity mechanism. Do not publish the JSON key or commit it to GitHub. The static page and /api endpoints must be served from the same origin (or configure a secure reverse proxy).

NOTES
- Cloud usage is billed by Google according to voice/model and character usage. Set budgets and API quotas in Google Cloud.
- The language list is a UI list, not a promise that every provider has a matching voice. The voice menu is populated from the actual provider response.
- Browser voice availability varies by device and installed language packs. Browser speech does not create MP3 files.
- The frontend splits long text into smaller chunks before sending requests. MP3 chunks are concatenated for download.
