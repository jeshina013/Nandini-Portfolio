# Nandini Mungah — Interactive Developer Portfolio

Welcome to the source repository of my professional portfolio website. This project is a modern, premium, and fully responsive developer portfolio built to showcase my enterprise consulting experience, backend software engineering skills, and personal project achievements.

The layout and design are inspired by clean, high-end developer sites like **Apple**, **Linear**, **Vercel**, and **GitHub**, using a sleek glassmorphic theme that defaults to dark mode.

---

## 🛠️ Technologies Used

This project is built as a lightweight, fast-loading, static website using modern web engineering tools:

1. **Frontend Core**:
   - **React 19**: A declarative, component-based user interface library.
   - **Vite**: A next-generation, ultra-fast frontend build tool and local dev server.
   - **JavaScript (ES6+)**: Powers interactive states and custom animations.
2. **Styling & Layout**:
   - **Vanilla CSS**: Optimized, high-performance styling using CSS Custom Properties (CSS variables) to support seamless Light/Dark mode changes.
   - **Flexbox & CSS Grid**: Powers the fully responsive layout adapting to mobile, tablet, and widescreen desktop displays.
3. **Typography & Assets**:
   - **Outfit & Plus Jakarta Sans**: Loaded from Google Fonts for a clean, professional geometric typeface.
   - **FontAwesome 6**: Provides sharp vector icons for technical capabilities, social shortcuts, and buttons.

---

## 🌟 Key Features & Interactions

*   **Dual Color Theme**: Seamless toggle between a sleek Dark Mode (default) and a clean, high-contrast Light Mode, saving user preferences in the browser's `localStorage`.
*   **Animated Subtitle Typing Effect**: Dynamically cycles through key professional roles: *Software Engineer*, *Backend Developer*, *.NET Developer*, and *SQL Enthusiast*.
*   **Roadmap Career Journey**: A visual timeline replacing a standard "About Me" section, highlighting progression from University to Enterprise ERP consulting and full-stack software development.
*   **Tilt Hover Effects**: Cards (capabilities, achievements, and projects) tilt dynamically in response to mouse cursor movement on desktop displays.
*   **Expandable Experience Modules**: Interactive company cards that expand on click to show detailed bulleted responsibilities and collapse to save screen space.
*   **Project Details Modals**: Opens modal overlays containing category specs, detailed descriptions, key feature checkmarks, and custom lessons learned.
*   **Download CV Feedback**: The download button updates with a success checkmark and a brief animation when clicked.
*   **Clipboard Copy Integration**: Clicking the Email address card copies `nandinimungah@gmail.com` to the clipboard and triggers a floating success toast at the bottom.
*   **Reading Progress & Back to Top**: A progress bar runs along the top of the viewport reflecting scroll position, and a floating button appears to scroll back to the top smoothly.

---

## 📁 Project Directory Structure

```text
Nandini-Portfolio/
├── public/                       # Static files copied to build output
│   ├── Nandini_Mungah_CV.pdf     # The downloadable CV document
│   ├── favicon.svg               # Tab favicon design
│   └── images/                   # Local image files
├── src/                          # Application source code
│   ├── assets/                   # Bundled assets (fonts, images)
│   ├── App.jsx                   # Main React code (data sources, hooks, components)
│   ├── index.css                 # Main stylesheet (custom CSS variables, themes, grids)
│   ├── main.jsx                  # React DOM mounting entry point
│   └── App.css                   # Component-specific styles (reserved)
├── index.html                    # Root HTML document and metadata
├── vite.config.js                # Vite development configuration
├── package.json                  # Dependencies and build script commands
└── README.md                     # This documentation file
```

---

## 💻 How to Run Locally

To launch this project on your local machine, ensure you have [Node.js](https://nodejs.org/) installed, then follow these steps:

### 1. Install Dependencies
Open your terminal in the project directory and install the required packages:
```bash
npm install
```

### 2. Start the Development Server
Run the local Vite dev server:
```bash
npm run dev
```
Once started, the terminal will display a local address, typically:
`➜  Local:   http://localhost:5173/`

Open that URL in your browser to view the interactive portfolio.

### 3. Build for Production
To generate a compiled bundle optimized for production servers:
```bash
npm run build
```
This outputs a ready-to-deploy static folder named `dist/` containing optimized HTML, CSS, and JS chunks.

### 4. Preview the Production Build
To preview how the compiled output will run in production:
```bash
npm run preview
```

---

## 🚀 How to Add and Publish on GitHub

Since this is a public repository, all sensitive personal information (such as exact home addresses or phone numbers) has been excluded. Follow these steps to push your local code to a public GitHub repository.

### 1. Initialize Git (If not already initialized)
```bash
git init
```

### 2. Add files to Staging
Stage all files to be committed:
```bash
git add .
```

### 3. Commit your changes
Create a commit with a descriptive message:
```bash
git commit -m "feat: redesign portfolio to a premium glassmorphic layout"
```

### 4. Create a Repository on GitHub
1. Go to your GitHub account and click **New Repository**.
2. Name it (e.g., `Nandini-Portfolio`).
3. Set visibility to **Public**.
4. Leave "Add a README", ".gitignore", and "License" unchecked (we already have them).
5. Click **Create repository**.

### 5. Link Local Repository to GitHub
Copy the remote URL from your GitHub page, then run:
```bash
# Rename default branch to main
git branch -M main

# Link remote origin
git remote add origin https://github.com/jeshina013/Nandini-Portfolio.git
```

### 6. Push to GitHub
```bash
git push -u origin main
```

---

## 📄 Note for Beginners (Code Highlights)

If you are new to React and styling:
*   **CSS Variables**: Located at the top of `src/index.css`. Transitioning themes is done by toggling the `.light-mode` and `.dark-mode` class on `:root`, changing the values of color variables instantly.
*   **State Management (`useState`)**: Located in `src/App.jsx`. States like `isDarkMode` and `activeProject` trigger re-renders to reflect modal popups and theme styles.
*   **Side Effects (`useEffect`)**: Handles event listeners for scroll percentages, tracking active navbar sections, and matching theme parameters on load.
*   **DOM Refs (`useRef`)**: Used by the stats counter and mouse tilt handlers to directly reference elements and compute local bounding coordinates.
