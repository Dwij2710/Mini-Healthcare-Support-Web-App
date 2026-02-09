# Deployment Guide

Follow these instructions to deploy your Healthcare App to a live URL.

## Option 1: Vercel (Recommended)

1.  **Install Vercel CLI**:
    ```bash
    npm install -g vercel
    ```
2.  **Login**:
    ```bash
    vercel login
    ```
3.  **Deploy**:
    Run the following command in your project folder:
    ```bash
    vercel
    ```
    - Set up and deploy: `Y`
    - Which scope: (Select your account)
    - Link to existing project: `N`
    - Project name: `healthcare-app` (or your choice)
    - In which directory: `./` (Just press Enter)
    - Want to modify settings: `N`

4.  **Result**: You will get a `https://your-project.vercel.app` link.

## Option 2: Netlify

1.  **Install Netlify CLI**:
    ```bash
    npm install -g netlify-cli
    ```
2.  **Login**:
    ```bash
    netlify login
    ```
3.  **Deploy**:
    ```bash
    netlify deploy --prod
    ```
    - Publish directory: `.` (Current directory)

4.  **Result**: You will get a `https://your-site.netlify.app` link.

## Option 3: Render / Others

Most static site hosts work similarly:
1.  Connect your GitHub repository.
2.  Settings:
    - **Root Directory**: `.`
    - **Build Command**: (Leave empty)
    - **Publish Directory**: `.` (or `./`)

## Important Note

I have renamed `healthcare-app.html` to **`index.html`**.
This ensures users can visit `https://yoursite.com` instead of `https://yoursite.com/healthcare-app.html`.
