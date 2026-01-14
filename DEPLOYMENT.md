# Deployment Guide

## Quick Deployment Steps

Your production build is ready in the `dist` folder. Follow these steps based on your hosting platform:

---

## Option 1: Apache Server (Shared Hosting/cPanel)

### 1. Upload Files
- Upload all contents from the `dist` folder to your server's public directory (e.g., `public_html`)
- Use FTP client (FileZilla, WinSCP) or cPanel File Manager

### 2. Configure Apache
Create/update `.htaccess` file in your public directory with the following:

```apache
# See .htaccess file in this repository
```

The `.htaccess` file is already created for you. Upload it to the same directory as `index.html`.

### 3. API Proxy Setup
Since your app makes requests to `/api`, you need to proxy these to `https://backend.ascww.org/api`:

**Option A: Using .htaccess (if mod_proxy is enabled)**
The provided `.htaccess` includes proxy rules.

**Option B: Update your app to use direct API calls**
If proxy doesn't work, you can update `src/api/news.ts` to use the full backend URL directly.

---

## Option 2: Nginx Server (VPS/Cloud)

### 1. Upload Files
Upload the `dist` folder contents to your web root (e.g., `/var/www/html`)

```bash
scp -r dist/* user@your-server:/var/www/html/
```

### 2. Configure Nginx
Use the provided `nginx.conf` configuration file. See the `nginx.conf` file in this repository.

### 3. Restart Nginx
```bash
sudo systemctl restart nginx
```

---

## Option 3: Vercel (Recommended - Free & Easy)

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Deploy
```bash
cd newsNext-main
vercel
```

Follow the prompts. Vercel will:
- Auto-detect the Vite project
- Build and deploy automatically
- Provide a live URL
- Handle the API proxy automatically using `vercel.json`

The `vercel.json` configuration is already created for you.

---

## Option 4: Netlify

### 1. Install Netlify CLI
```bash
npm install -g netlify-cli
```

### 2. Deploy
```bash
netlify deploy --prod --dir=dist
```

Or drag and drop the `dist` folder in Netlify's web interface.

The `netlify.toml` configuration is already created for you.

---

## Important Notes

### API Proxy
Your app makes requests to `/api/*` which need to be proxied to `https://backend.ascww.org/api/*`

- **Development**: Vite dev server handles this automatically
- **Production**: Your hosting platform must proxy these requests OR update the code to use direct URLs

### Client-Side Routing
Since you're using React Router, all routes should serve `index.html`. The configuration files handle this automatically.

### Environment Variables
If you need to configure the API URL dynamically, create a `.env` file and update your code to use `import.meta.env.VITE_API_URL`

---

## Configuration Files Created

- `.htaccess` - Apache server configuration
- `nginx.conf` - Nginx server configuration
- `vercel.json` - Vercel deployment configuration
- `netlify.toml` - Netlify deployment configuration

Choose the appropriate file based on your hosting platform and upload it with your `dist` folder contents.
