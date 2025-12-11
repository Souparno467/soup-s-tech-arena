# GitHub Pages Deployment Guide

This project is configured to deploy automatically to GitHub Pages using GitHub Actions.

## Automatic Deployment

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions**
   - The workflow will automatically deploy on every push to `main` or `master` branch

3. **Your site will be available at:**
   - `https://Souparno467.github.io/` (root GitHub Pages site)
   - Or your custom domain if configured

## Manual Deployment (Alternative)

If you prefer to deploy manually:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder:**
   - Use GitHub Desktop, or
   - Use the `gh-pages` package:
     ```bash
     npm install --save-dev gh-pages
     ```
   - Add to `package.json`:
     ```json
     "scripts": {
       "deploy": "gh-pages -d dist"
     }
     ```
   - Run: `npm run deploy`

## Important Notes

- The base path is set to `/` for root GitHub Pages sites (`Souparno467.github.io`)
- Repository name must be `Souparno467.github.io` for root GitHub Pages
- The `404.html` file handles client-side routing for GitHub Pages

## Troubleshooting

- **Routes not working:** Ensure `404.html` is in the `public` folder and gets copied to `dist`
- **Assets not loading:** Check that the `base` path in `vite.config.ts` matches your repository name
- **Build fails:** Check GitHub Actions logs in the **Actions** tab

