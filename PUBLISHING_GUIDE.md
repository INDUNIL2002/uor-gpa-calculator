# How to Publish Your GPA Calculator for Free

Since your app is a "Static Web App" (HTML/CSS/JS) connecting to a Google Sheets backend, you can host it for free on **GitHub Pages**. This is the most reliable way to handle 1000+ students.

## Prerequisites
- A valid Google Account (which you already have for the backend).
- A **GitHub Account**. If you don't have one, [Sign up here](https://github.com/join).

## Step 1: Create a GitHub Repository

1.  Log in to [GitHub](https://github.com).
2.  Click the **+** icon in the top-right corner and select **New repository**.
3.  **Repository name**: Give it a name like `uor-gpa-calculator` or `agriculture-gpa`.
4.  **Public/Private**: Select **Public** (GitHub Pages is free for public repos).
5.  **Initialize**: Check "Add a README file" (optional but recommended).
6.  Click **Create repository**.

## Step 2: Upload Your Files

1.  In your new repository, click **Add file** > **Upload files**.
2.  Drag and drop ALL the files from your local project folder into the browser window.
    *   `index.html`
    *   `dashboard.html`
    *   `admin.html`
    *   `style.css`
    *   `app.js`
    *   `sw.js`
    *   `manifest.json`
    *   `icon-192.png`, `icon-512.png` (and any other images)
3.  Wait for the files to upload.
4.  In the "Commit changes" box at the bottom, type "Initial release".
5.  Click **Commit changes**.

## Step 3: Enable GitHub Pages

1.  Go to the **Settings** tab of your repository.
2.  On the left menu, click **Pages** (under the "Code and automation" section).
3.  Under **Build and deployment** > **Source**, select **Deploy from a branch**.
4.  Under **Branch**, select `main` (or `master`) and folder `/ (root)`.
5.  Click **Save**.

## Step 4: Verify & Share

1.  Wait about 1-2 minutes. detailed status can be found in the **Actions** tab.
2.  Refresh the **Settings > Pages** page.
3.  You will see a bar at the top saying: "Your site is live at..."
4.  **Copy that URL**. That is your public link! (e.g., `https://yourusername.github.io/uor-gpa-calculator/`)
5.  Open it on your phone to test the PWA features (Add to Home Screen).

## Important Notes for 1000 Students

### 1. Google Quotas
You are using a free Google account for the backend.
-   **Concurrent Users**: Google limits script executions to roughly 30 concurrent users. 
-   **Impact**: If 1000 students try to log in *at the exact same second*, some will get an error.
-   **Solution**: We added "Retry Logic" to your app. If it fails, it will automatically wait a second and try again. This smoothes out the traffic.

### 2. Admin Security
-   **Warning**: Your `admin.html` is protected only by a simple check in the browser. A tech-savvy student could technically bypass this to *view* the admin page layout.
-   **Data Safety**: However, as long as your *Google Apps Script* backend checks for a valid admin ID before sending sensitive student data, the data itself is safe. **Ensure your Google Script has checks like `if (user_role != 'admin') return error;`**.

### 3. Updates
-   To update the app, just upload the new files to the GitHub repository again (Step 2). The changes will go live automatically in a few minutes.
