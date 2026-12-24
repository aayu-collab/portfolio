# Ayushi Rai — Personal Developer Portfolio

Modern, responsive dark-themed developer portfolio built with **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **EmailJS**, configured for **Vercel** deployment.

## Tech Stack

- **Framework:** React.js + Vite (JavaScript)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React + custom SVG brand icons
- **Contact Form:** EmailJS (`@emailjs/browser`)
- **Deployment:** Vercel (`vercel.json` included)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example` and fill in your EmailJS credentials:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

   **EmailJS Template Variables Used:**
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{reply_to}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{to_name}}`

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Customization Checklist

- **Resume PDF:** Replace `public/Ayushi_Rai_Resume.pdf` with your final formatted resume PDF (keeping the same filename, or update `resumeUrl` in `src/data/portfolioData.js`).
- **Project GitHub Links:** Project cards currently point to your GitHub repositories tab (`https://github.com/aayu-collab?tab=repositories`) as a placeholder. Update `githubUrl` and set `isPlaceholderRepo: false` in `src/data/portfolioData.js` as individual repositories are published.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` under **Project Settings → Environment Variables**.
4. Deploy (`npm run build` outputs to `dist`).
