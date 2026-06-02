# Windows 11 Setup Guide - Portfolio Website

This guide will help you set up and run the portfolio website on your Windows 11 machine.

## Prerequisites

Before you begin, make sure you have the following installed on your Windows 11 computer:

### 1. Install Node.js

1. Visit the official Node.js website: https://nodejs.org/
2. Download the **LTS (Long Term Support)** version for Windows
3. Run the installer (`.msi` file)
4. Follow the installation wizard:
   - Accept the license agreement
   - Use default installation path: `C:\Program Files\nodejs\`
   - Make sure "Add to PATH" is checked
   - Click "Install"
5. Verify installation by opening **Command Prompt** or **PowerShell**:
   ```cmd
   node --version
   npm --version
   ```
   You should see version numbers (e.g., `v20.11.0` and `10.8.2`)

### 2. Install Git (Optional, for version control)

1. Visit: https://git-scm.com/download/win
2. Download and run the installer
3. Use default settings during installation
4. Verify installation:
   ```cmd
   git --version
   ```

### 3. Install a Code Editor (Recommended)

Download and install **Visual Studio Code**:
1. Visit: https://code.visualstudio.com/
2. Download for Windows
3. Install with default settings
4. Recommended extensions to install:
   - ESLint
   - Prettier - Code formatter
   - Tailwind CSS IntelliSense

## Setting Up the Project

### Step 1: Open Terminal

You can use any of these:
- **Command Prompt**: Press `Win + R`, type `cmd`, press Enter
- **PowerShell**: Right-click Start menu → "Windows PowerShell"
- **VS Code Terminal**: Open VS Code → Terminal → New Terminal (Ctrl + `)

### Step 2: Navigate to Your Project

1. First, decide where you want to store the project. For example:
   ```cmd
   cd C:\Users\YourUsername\Documents
   ```

2. If you have the project as a zip file:
   - Extract the zip file to a folder
   - Navigate to that folder:
   ```cmd
   cd path\to\portfolio
   ```

3. If you're cloning from GitHub:
   ```cmd
   git clone <your-repository-url>
   cd portfolio
   ```

### Step 3: Install Dependencies

Once you're in the `portfolio` folder, install all required packages:

```cmd
npm install
```

This will take a few minutes. You'll see a progress bar and package names being installed.

### Step 4: Start the Development Server

After installation completes, start the development server:

```cmd
npm run dev
```

You should see output like:
```
  VITE v7.1.12  ready in 273 ms

  ➜  Local:   http://localhost:5000/
  ➜  Network: http://192.168.x.x:5000/
```

### Step 5: View Your Website

1. Open your web browser (Chrome, Edge, Firefox, etc.)
2. Go to: `http://localhost:5000`
3. Your portfolio website should now be visible!

## Making Changes

### Editing Content

All content is in JSON files located in `src/data/`:

1. Open the project folder in VS Code:
   ```cmd
   code .
   ```

2. Navigate to `src/data/` folder
3. Edit the JSON files:
   - `personal.json` - Your name, email, summary
   - `skills.json` - Your technical skills
   - `experience.json` - Work experience
   - `projects.json` - Your projects
   - `education.json` - Educational background
   - `certifications.json` - Certifications and courses

4. Save the file (Ctrl + S)
5. The website will automatically reload with your changes!

### Updating Your Resume

1. Prepare your resume as a PDF file
2. Rename it to: `Faiso_Hussein_Resume.pdf`
3. Replace the file in the `public/` folder
4. The download button will now serve your new resume

## Building for Production

When you're ready to deploy your website:

```cmd
npm run build
```

This creates an optimized version in the `dist` folder.

To preview the production build locally:

```cmd
npm run preview
```

## Common Issues and Solutions

### Issue 1: "npm is not recognized"

**Solution**: Node.js wasn't added to PATH during installation.
1. Uninstall Node.js
2. Reinstall and make sure "Add to PATH" is checked
3. Restart your computer
4. Try again

### Issue 2: Port 5000 is already in use

**Solution**: Another application is using port 5000.

Option 1 - Stop the other application:
```cmd
netstat -ano | findstr :5000
taskkill /PID <process-id> /F
```

Option 2 - Use a different port:
1. Open `vite.config.ts`
2. Change port number (e.g., 5001)
3. Save and restart: `npm run dev`

### Issue 3: Permission errors during npm install

**Solution**: Run as Administrator
1. Close Command Prompt/PowerShell
2. Right-click on Command Prompt/PowerShell
3. Select "Run as administrator"
4. Navigate to project folder and try again

### Issue 4: Website shows blank page

**Solution**:
1. Check the browser console (F12 → Console tab)
2. Look for error messages
3. Make sure all JSON files in `src/data/` are valid
4. Restart the dev server: Stop (Ctrl + C) and run `npm run dev` again

## Tips for Windows Users

1. **File Paths**: Windows uses backslashes (`\`) but most modern tools accept forward slashes (`/`)

2. **Opening Project in VS Code**:
   ```cmd
   cd path\to\portfolio
   code .
   ```

3. **Stopping the Dev Server**:
   - Press `Ctrl + C` in the terminal
   - Type `Y` when asked to terminate

4. **Clearing npm Cache** (if you encounter weird errors):
   ```cmd
   npm cache clean --force
   ```

5. **Updating Dependencies**:
   ```cmd
   npm update
   ```

## Deploying Your Website

### Option 1: Vercel (Recommended)

1. Create account at: https://vercel.com
2. Install Vercel CLI:
   ```cmd
   npm install -g vercel
   ```
3. Deploy:
   ```cmd
   vercel
   ```
4. Follow the prompts

### Option 2: Netlify

1. Create account at: https://netlify.com
2. Drag and drop the `dist` folder (after running `npm run build`)
3. Your site is live!

### Option 3: GitHub Pages

1. Push your code to GitHub
2. In repository settings, enable GitHub Pages
3. Set source to GitHub Actions
4. Create deployment workflow

## Need Help?

- Check the main README.md for more details
- Visit the official documentation:
  - React: https://react.dev/
  - Vite: https://vitejs.dev/
  - Tailwind CSS: https://tailwindcss.com/

## Quick Command Reference

```cmd
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install a new package
npm install package-name

# Update all packages
npm update
```

---

**Happy coding! 🚀**

If you encounter any issues not covered in this guide, please check the main README.md or seek help from the developer community.