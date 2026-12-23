# Public Resume Folder

For privacy, your personal resume PDF is **not** automatically placed in the public web build until you approve sharing it publicly.

To enable one-click PDF downloads on your deployed portfolio:

1. Copy your approved public PDF here as `Mukesh-Kumar-S-Resume.pdf`.
2. Open `src/data/profile.js` and update:
   ```js
   resume: {
     publicPdfUrl: "./public/resume/Mukesh-Kumar-S-Resume.pdf",
     filename: "Mukesh-Kumar-S-Resume.pdf",
   }
   ```
3. Redeploy to Cloudflare Pages.
