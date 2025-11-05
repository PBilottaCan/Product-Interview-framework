# Deploy to GitHub

## Steps to Deploy:

1. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Name it (e.g., `shopify-demo`)
   - **DO NOT** initialize with README, .gitignore, or license
   - Click "Create repository"

2. **Add the remote and push:**
   ```bash
   # Replace YOUR_USERNAME and REPO_NAME with your actual GitHub username and repository name
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

3. **If you prefer SSH:**
   ```bash
   git remote add origin git@github.com:YOUR_USERNAME/REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

## After pushing, you can:
- View your code on GitHub
- Deploy to Vercel, Netlify, or other platforms
- Share the repository with others

