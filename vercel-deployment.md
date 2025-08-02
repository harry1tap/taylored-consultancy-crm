# Vercel Deployment Instructions

## Prerequisites
- GitHub repository created and code pushed
- Vercel account (free tier is fine)

## Step 1: Connect to Vercel
1. Go to https://vercel.com and sign in/up
2. Click "New Project"
3. Import your GitHub repository: `taylored-consultancy-crm`

## Step 2: Configure Deployment
Vercel will auto-detect Next.js settings. Use these settings:
- **Framework Preset**: Next.js
- **Build Command**: `npm run build` (auto-detected)
- **Output Directory**: `.next` (auto-detected)
- **Install Command**: `npm install` (auto-detected)

## Step 3: Environment Variables
No environment variables needed for this demo (uses mock data).

## Step 4: Deploy
1. Click "Deploy"
2. Wait for build to complete (~2-3 minutes)
3. Get your live URL (will be something like: `https://taylored-consultancy-crm-abc123.vercel.app`)

## Step 5: Custom Domain (Optional)
If you want a custom domain:
1. Go to project settings in Vercel
2. Add your domain
3. Configure DNS records as instructed

## Demo Features to Showcase
Your live demo will include:
- ✅ Modern CRM interface
- ✅ Specialized lead pipeline (9 stages)
- ✅ Industry segmentation (Medical Devices, Cosmetics, Food Supplements)
- ✅ Visual pipeline progress indicators  
- ✅ Lead stage management with next actions
- ✅ Company profiles with activity timelines
- ✅ Filtering by industry and lead stage
- ✅ Realistic regulatory consulting mock data
- ✅ Responsive design for all devices

## Demo Login
Use any email/password combination - the demo uses mock authentication.