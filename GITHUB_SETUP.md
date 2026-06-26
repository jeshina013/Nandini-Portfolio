# Moving and Pushing the Project to GitHub

This repository is already initialized with Git and linked to the remote GitHub repository at `https://github.com/jeshina013/Nandini-Portfolio.git` on the `main` branch.

Below are the steps to push the new updates you just received to this repository, or link it to a new repository if you wish to change it.

---

## Option A: Push Recent Updates to the Existing Repository (Default)

Since the project is already linked to your GitHub repository, follow these commands in your terminal (VS Code Terminal or PowerShell) to upload the modifications:

### 1. Stage the modifications:
```bash
git add .
```

### 2. Commit the changes:
```bash
git commit -m "Update background, sun outline icon, remove scroll mouse, update skills, project dates, and add whatsapp contact"
```

### 3. Push to GitHub:
```bash
git push origin main
```

---

## Option B: Move/Push to a New GitHub Repository

If you want to move this project to a new, separate GitHub repository, follow these steps:

### 1. Create a new repository on GitHub
1. Go to [github.com](https://github.com/) and log in.
2. Click **New** (or the **+** icon in the top right -> **New repository**).
3. Choose a name (e.g., `Nandini-Portfolio-New`) and click **Create repository**.
4. Copy the repository URL (e.g., `https://github.com/jeshina013/your-new-repo.git`).

### 2. Update the remote URL in your project terminal
Run the following command to update the local repository to point to your new URL:
```bash
git remote set-url origin https://github.com/jeshina013/your-new-repo.git
```
*(Replace the URL above with your actual copied repository URL)*

### 3. Stage, commit, and push your code
```bash
# Add all files
git add .

# Commit changes
git commit -m "Initial commit with new design updates"

# Push to your new repository
git push -u origin main
```
