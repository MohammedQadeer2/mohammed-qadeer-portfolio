# Backend Setup Guide

This document provides instructions for setting up the MongoDB Atlas database and deploying the contact form backend.

---

## MongoDB Atlas Configuration

### 1. Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account or log in if you already have one

### 2. Create a Cluster

1. Click **"Build a Database"**
2. Choose **"M0 FREE"** tier (suitable for small portfolios)
3. Select your preferred cloud provider and region
4. Name your cluster (e.g., `portfolio-cluster`)
5. Click **"Create"**

### 3. Configure Database Access

1. In the left sidebar, click **"Database Access"** under "Security"
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Set username (e.g., `portfolio-user`)
5. Generate a secure password (save this!)
6. Under "Database User Privileges", select **"Read and write to any database"**
7. Click **"Add User"**

### 4. Configure Network Access

1. In the left sidebar, click **"Network Access"** under "Security"
2. Click **"Add IP Address"**
3. For development: Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - For production: Add specific Vercel IP ranges or use 0.0.0.0/0 (Atlas has authentication)
4. Click **"Confirm"**

### 5. Get Connection String

1. Go back to **"Database"** in the left sidebar
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Select **"Node.js"** as the driver
5. Copy the connection string (looks like this):
   ```
   mongodb+srv://<username>:<password>@cluster.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<username>` and `<password>` with your database user credentials
7. Add your database name after the `/`: 
   ```
   mongodb+srv://portfolio-user:YOUR_PASSWORD@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
   ```

---

## Local Development Setup

### 1. Create Environment File

Create a `.env.local` file in the project root:

```bash
# .env.local
MONGODB_URI=mongodb+srv://portfolio-user:YOUR_PASSWORD@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
NODE_ENV=development
```

**Important:** 
- Replace `YOUR_PASSWORD` with your actual database password
- Never commit `.env.local` to Git (already in `.gitignore`)

### 2. Test the Connection

Start the development server:

```bash
pnpm dev
```

Navigate to `http://localhost:3000` and try submitting the contact form. Check the browser console and terminal for any errors.

---

## Database Collections

The application automatically creates the following collections:

### `contactMessages`
Stores submitted contact form messages.

**Schema:**
```typescript
{
  name: string;           // Submitter's name
  email: string;          // Submitter's email
  message: string;        // Message content
  ipHash: string;         // Hashed IP address (for rate limiting)
  submittedAt: Date;      // Submission timestamp
  read: boolean;          // Whether the message has been read
}
```

### `rateLimits`
Tracks submission attempts for rate limiting.

**Schema:**
```typescript
{
  ipHash: string;         // Hashed IP address
  timestamp: Date;        // Submission attempt time
}
```

**Note:** Old rate limit records (>1 hour) are automatically cleaned up.

---

## Vercel Deployment Setup

### 1. Add Environment Variables to Vercel

1. Go to your Vercel project dashboard
2. Navigate to **Settings → Environment Variables**
3. Add the following variables:
   - **Variable name:** `MONGODB_URI`
   - **Value:** Your full MongoDB Atlas connection string
   - **Environments:** Check all (Production, Preview, Development)
4. Click **"Save"**

### 2. Deploy

```bash
# Push to your Git repository
git add .
git commit -m "Add contact form backend"
git push origin main
```

Vercel will automatically deploy the changes.

### 3. Verify Deployment

1. Wait for deployment to complete
2. Visit your production URL
3. Test the contact form
4. Check the MongoDB Atlas dashboard to verify messages are being stored

---

## Viewing Submitted Messages

### Option 1: MongoDB Atlas Dashboard

1. Log into MongoDB Atlas
2. Click **"Browse Collections"** on your cluster
3. Navigate to `portfolio → contactMessages`
4. View all submitted messages

### Option 2: MongoDB Compass (Desktop App)

1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect using your connection string
3. Browse the `portfolio.contactMessages` collection

---

## Security Features Implemented

### ✅ Input Validation
- Server-side validation using Zod
- Name: 2-100 characters
- Email: Valid email format, max 255 characters
- Message: 10-2000 characters
- All inputs trimmed and sanitized

### ✅ Rate Limiting
- MongoDB-backed rate limiting (persistent across serverless restarts)
- Limit: 5 submissions per IP per hour
- Automatic cleanup of old rate limit records

### ✅ Spam Protection
- Honeypot field (`website`) - silently rejects if filled
- Duplicate submission detection (same email + message within 5 minutes)
- IP address hashing (privacy-preserving)

### ✅ Error Handling
- Internal errors never exposed to client
- Generic error messages for server failures
- Specific validation errors for user input
- Network error handling on client

### ✅ Credential Security
- MongoDB URI stored only in environment variables
- Never exposed to browser or client-side code
- No credentials in Git repository

---

## Testing Checklist

Before going live, verify the following:

- [ ] MongoDB Atlas cluster is running
- [ ] Database user has correct permissions
- [ ] Network access is configured
- [ ] `.env.local` has correct `MONGODB_URI`
- [ ] Contact form submits successfully in development
- [ ] Messages appear in MongoDB Atlas dashboard
- [ ] Rate limiting works (try submitting 6 times quickly)
- [ ] Duplicate detection works (submit same message twice)
- [ ] Validation errors display correctly (empty fields, invalid email, etc.)
- [ ] Success message displays after submission
- [ ] Environment variables configured in Vercel
- [ ] Production deployment works
- [ ] Contact form works on production URL

---

## Troubleshooting

### "MONGODB_URI environment variable not defined"

**Solution:** Create `.env.local` file with your MongoDB connection string.

### "Connection timeout" or "Network error"

**Solutions:**
- Check MongoDB Atlas Network Access settings
- Verify connection string is correct
- Ensure cluster is running (not paused)

### "Authentication failed"

**Solutions:**
- Check username and password in connection string
- Verify database user has correct permissions
- Ensure special characters in password are URL-encoded

### Rate limiting not working

**Solution:** Rate limiting is MongoDB-backed, so it requires a valid database connection. Check MongoDB Atlas logs.

### Messages not appearing in database

**Solutions:**
- Check browser console for errors
- Check server logs (`pnpm dev` output)
- Verify database name in connection string
- Check MongoDB Atlas logs in dashboard

---

## Production Monitoring

### View Logs in Vercel

1. Go to your Vercel project
2. Click on a deployment
3. Navigate to the **"Functions"** tab
4. Click on `/api/contact`
5. View real-time logs and errors

### View Database Activity

1. Log into MongoDB Atlas
2. Go to your cluster
3. Click **"Metrics"** to view:
   - Database operations
   - Connection count
   - Storage usage

---

## Support

For issues with:
- **MongoDB Atlas:** [Atlas Documentation](https://docs.atlas.mongodb.com/)
- **Next.js API Routes:** [Next.js Docs](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- **Vercel Deployment:** [Vercel Documentation](https://vercel.com/docs)

---

**Last Updated:** December 2024
