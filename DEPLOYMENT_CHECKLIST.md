# Deployment Checklist

## ✅ Build Complete
- [x] Production build created in `dist` folder
- [x] TypeScript errors fixed
- [x] All dependencies bundled

## 📦 Files Ready for Upload

Your `dist` folder contains everything needed for production:
```
dist/
├── index.html
├── .htaccess (for Apache servers)
├── logo.png
├── icon.png
└── assets/
    ├── index-ClPdTOdr.css
    ├── index-DA8sKBUw.js
    └── logo-DaoL_pBx.png
```

## 🚀 Deployment Options

### Option 1: Apache Server (cPanel/Shared Hosting) ⭐ Most Common
1. Login to your cPanel or FTP
2. Navigate to `public_html` folder (or your domain's root folder)
3. Upload ALL files from the `dist` folder
4. The `.htaccess` file is already included - it will handle:
   - API proxy to `backend.ascww.org`
   - Client-side routing
   - Performance optimization

**Note**: If API proxy doesn't work (some shared hosts disable mod_proxy), see below for alternative.

---

### Option 2: Vercel (Free, Easy, Recommended) ⭐⭐⭐
```bash
# Install Vercel CLI (one time)
npm install -g vercel

# Deploy
vercel

# Or deploy directly
vercel --prod
```

Vercel automatically handles:
- API proxy configuration
- HTTPS
- CDN
- Automatic deployments

---

### Option 3: Netlify (Free & Easy)
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

Or drag & drop the `dist` folder at [netlify.com/drop](https://app.netlify.com/drop)

---

### Option 4: Nginx Server (VPS/Cloud)
1. Upload `dist` folder to `/var/www/html`
2. Copy `nginx.conf` settings to your Nginx config
3. Test: `sudo nginx -t`
4. Restart: `sudo systemctl restart nginx`

---

## ⚠️ Important: API Proxy

Your app makes requests to `/api/*` which need to reach `https://backend.ascww.org/api/*`

### If proxy doesn't work on your server:
Update `src/api/news.ts` to use direct URLs:

```typescript
const apiClient = axios.create({
    baseURL: 'https://backend.ascww.org/api', // Direct URL instead of '/api'
    headers: {
        'Content-Type': 'application/json',
    },
});
```

Then rebuild:
```bash
npm run build
```

---

## 🧪 Test Your Deployment

After uploading, test:
1. Visit your domain - should show the news portal
2. Check if news items load correctly
3. Click on a news item - should open details page
4. Check browser console for any errors

---

## 📞 Need Help?

**Common Issues:**

1. **Blank page**: Check browser console, might be routing issue
2. **News not loading**: API proxy might not be working - use direct URL method above
3. **404 errors on refresh**: Client-side routing not configured - check `.htaccess` or server config

**Quick Fix for API Issues:**
If news doesn't load, it's likely the API proxy. Use the "direct URL method" mentioned above.

---

## ✨ You're Ready!

Choose your deployment method and follow the steps. Vercel or Netlify are the easiest if you want a quick deployment.

For traditional hosting (cPanel/Apache), just upload the `dist` folder contents.
