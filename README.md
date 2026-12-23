# Sharvansai Yadavalli – Portfolio
React + Vite + Lucide icons.

## Run locally (Node.js 20+)
    npm install
    npm run dev        # open the URL shown
    npm run build      # production build in dist/

## Push to GitHub
Create an empty repository on github.com, then:

    git init
    git add .
    git commit -m "Portfolio"
    git branch -M main
    git remote add origin https://github.com/Sharvansai22/<repo-name>.git
    git push -u origin main

## Deploy on Vercel
1. vercel.com > Add New > Project > import the repository.
2. Framework preset: Vite. Build command `npm run build`, output `dist`.
3. Deploy. Later pushes redeploy automatically.
To keep your existing URL, push to the repository already connected to that Vercel project.

## Editing
- Resume: add `public/resume.pdf`, then set `resume = '/resume.pdf'` in `src/data.js`.
- The contact form opens the visitor's email app; it does not send from the site itself.
