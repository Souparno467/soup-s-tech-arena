# Manual Deployment Guide (No Command Line)

This guide shows you how to deploy your portfolio to GitHub Pages using GitHub Desktop or the GitHub web interface.

## Option 1: Using GitHub Desktop (Easiest)

### Step 1: Install GitHub Desktop
1. Download GitHub Desktop from: https://desktop.github.com/
2. Install and sign in with your GitHub account

### Step 2: Clone Your Repository
1. Open GitHub Desktop
2. Click **File** → **Clone Repository**
3. Select your `soup-s-tech-arena` repository
4. Choose a local folder and click **Clone**

### Step 3: Build Your Project
1. Open the project folder in your file explorer
2. Double-click `package.json` or right-click → **Open with** → **Node.js** (if available)
3. Or use a code editor like VS Code:
   - Right-click the project folder → **Open with Code**
   - Open the integrated terminal (View → Terminal)
   - Run: `npm install` (first time only)
   - Run: `npm run build`

### Step 4: Enable GitHub Pages via Web Interface
1. Go to https://github.com/yourusername/soup-s-tech-arena
2. Click **Settings** (top right of repository)
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select **GitHub Actions**
5. Click **Save**

### Step 5: Push Changes
1. In GitHub Desktop, you'll see your changes
2. Write a commit message (e.g., "Deploy portfolio")
3. Click **Commit to main**
4. Click **Push origin** (or **Publish branch** if first time)

The GitHub Actions workflow will automatically build and deploy your site!

---

## Option 2: Using GitHub Web Interface Only

### Step 1: Build Locally (One-time Setup)
You still need to build the project once. Use one of these methods:

**Method A: Using VS Code (Recommended)**
1. Download VS Code: https://code.visualstudio.com/
2. Open your project folder in VS Code
3. Open Terminal (View → Terminal)
4. Run: `npm install`
5. Run: `npm run build`
6. The `dist` folder will be created

**Method B: Using Online Build Tools**
- Use CodeSandbox, StackBlitz, or similar online IDE
- Upload your project
- Run build commands there
- Download the `dist` folder

### Step 2: Upload dist Folder to GitHub
1. Go to your repository on GitHub
2. Click **Add file** → **Upload files**
3. Drag and drop the entire `dist` folder contents
4. Commit the changes

### Step 3: Enable GitHub Pages
1. Go to **Settings** → **Pages**
2. Under **Source**, select **Deploy from a branch**
3. Select **main** branch and **/ (root)** folder
4. Click **Save**

**Note:** This method requires manually uploading the `dist` folder each time you make changes.

---

## Option 3: Using GitHub Desktop + GitHub Actions (Recommended)

This is the easiest method - you just push code, and GitHub builds it automatically!

### Steps:
1. **Install GitHub Desktop** (if not already installed)
2. **Clone your repository** in GitHub Desktop
3. **Make changes** to your code
4. **Commit and push** using GitHub Desktop
5. **Enable GitHub Actions** in repository Settings → Pages → Source: GitHub Actions

That's it! Every time you push, GitHub will automatically:
- Build your project
- Deploy it to GitHub Pages
- Make it live at `https://yourusername.github.io/soup-s-tech-arena/`

---

## Troubleshooting

### Build folder not found?
- Make sure you ran `npm run build` first
- Check that the `dist` folder exists in your project root

### Pages not updating?
- Wait 1-2 minutes for GitHub to process
- Check the **Actions** tab in your repository for build status
- Make sure GitHub Pages is enabled in Settings

### Routes not working?
- Ensure `404.html` is in your `public` folder
- Check that GitHub Actions workflow completed successfully

---

## Quick Reference

**Repository Settings Path:**
`https://github.com/yourusername/soup-s-tech-arena/settings/pages`

**Your Live Site:**
`https://Souparno467.github.io/`

**Build Status:**
Check the **Actions** tab in your repository

