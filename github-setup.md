# GitHub Setup Instructions

## Step 1: Create GitHub Repository
1. Go to https://github.com and sign in
2. Click "+" → "New repository"
3. Repository name: `taylored-consultancy-crm`
4. Description: `CRM system with specialized lead pipeline for regulatory affairs consultancy`
5. Make it **Public** (for client demo)
6. Don't initialize with README/gitignore (we have them)
7. Click "Create repository"

## Step 2: Get Repository URL
Copy the HTTPS URL from GitHub (looks like):
`https://github.com/YOUR_USERNAME/taylored-consultancy-crm.git`

## Step 3: Commands to Run
Once you have the URL, run these commands in the project directory:

```bash
# Add GitHub as remote origin (replace YOUR_USERNAME with actual username)
git remote add origin https://github.com/YOUR_USERNAME/taylored-consultancy-crm.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 4: Verify
Go to your GitHub repository page to confirm all files are uploaded.