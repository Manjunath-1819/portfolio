# Manjunath — Personal Portfolio Website

A clean, modern, and responsive personal portfolio built with **React.js**, **Vite**, **CSS**, and **Lucide React** icons.

## Folder Structure

```text
MyWebsite/
├── public/
│   └── images/           # Project thumbnails & optional profile photo
├── src/
│   ├── components/       # Reusable section components (Navbar, Hero, About, etc.)
│   ├── data/
│   │   └── portfolioData.js  # Single file to edit personal info, skills, projects & links
│   ├── styles/
│   │   └── index.css     # Global dark theme & responsive styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Customizing Your Portfolio

Open `src/data/portfolioData.js` to update:
- **Profile Photo**: Place your photo in `public/images/profile.jpg` and set `profileImage: '/images/profile.jpg'`.
- **Projects**: Replace the 3 sample project ideas with your completed projects, screenshots, GitHub repo URLs, and Live Demo URLs.
- **Education**: Fill in your academic years (`duration`) and current `cgpa`.
- **Contact Links**: Replace placeholder email, GitHub, and LinkedIn URLs with your real links.

## Contact Form Delivery

The contact form in `src/components/Contact.jsx` supports two zero-backend options:

- **Fastest (~300ms) — Web3Forms (Recommended)**:
  1. Go to [web3forms.com](https://web3forms.com/), enter `2400030565cse4@gmail.com`, and copy your free Access Key.
  2. Paste it into `web3formsAccessKey` inside `src/data/portfolioData.js`.
- **Default — FormSubmit**:
  1. Works without an access key, though SMTP responses take a few seconds.
  2. Submit one test message and click the **"Activate Form"** link sent to `2400030565cse4@gmail.com`.

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Upload to GitHub

1. Create a new repository on GitHub (e.g., `portfolio`).
2. Run these commands in your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

## Deploy with Vercel

1. Go to [vercel.com](https://vercel.com/) and sign in with GitHub.
2. Click **Add New → Project** and import your GitHub repository.
3. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`).
4. Click **Deploy** to publish your portfolio online.
