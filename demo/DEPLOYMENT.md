# PDRL Demo - Deployment Guide

Quick guide to deploy the PDRL Framework demo to various hosting platforms.

## Pre-Deployment Checklist

- [ ] All dependencies installed: `npm install`
- [ ] Production build successful: `npm run build`
- [ ] Build tested locally: `npm run preview`
- [ ] No console errors in browser
- [ ] Demo runs successfully end-to-end

## Option 1: Vercel (Recommended)

**Best for**: Fastest deployment, zero configuration, automatic HTTPS

### Steps

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Navigate to demo directory:
```bash
cd /Users/przpgo/code/pdrl-framework/demo
```

3. Deploy:
```bash
vercel
```

4. Follow prompts:
   - Link to existing project? **No**
   - Project name? **pdrl-framework-demo**
   - Directory? **.** (current directory)
   - Build command? **npm run build**
   - Output directory? **dist**

5. Done! Your URL: `https://pdrl-framework-demo.vercel.app`

### Vercel Dashboard
- Visit [vercel.com](https://vercel.com)
- View deployment status
- Configure custom domain
- Monitor analytics

**Deployment Time**: ~2 minutes

---

## Option 2: Netlify

**Best for**: Drag-and-drop simplicity, generous free tier

### Method A: Drag & Drop (Easiest)

1. Build locally:
```bash
npm run build
```

2. Visit [app.netlify.com/drop](https://app.netlify.com/drop)

3. Drag the `dist/` folder to the upload area

4. Done! Get your URL: `https://random-name-123.netlify.app`

### Method B: Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login:
```bash
netlify login
```

3. Deploy:
```bash
cd /Users/przpgo/code/pdrl-framework/demo
npm run build
netlify deploy --prod --dir=dist
```

4. Follow prompts to create site

**Deployment Time**: ~3 minutes

---

## Option 3: GitHub Pages

**Best for**: Free hosting integrated with GitHub repository

### Steps

1. Install gh-pages package:
```bash
npm install --save-dev gh-pages
```

2. Add deploy script to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Configure base path in `vite.config.js`:
```javascript
export default defineConfig({
  base: '/pdrl-framework/',  // Replace with your repo name
  plugins: [react()],
})
```

4. Build and deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages:
   - Go to repository Settings
   - Pages section
   - Source: gh-pages branch
   - Save

6. Access at: `https://username.github.io/pdrl-framework/`

**Deployment Time**: ~5 minutes (first time)

---

## Option 4: Self-Hosted (Apache/Nginx)

**Best for**: Full control, existing infrastructure

### Apache

1. Build locally:
```bash
npm run build
```

2. Copy files to web root:
```bash
cp -r dist/* /var/www/html/pdrl-demo/
```

3. Configure `.htaccess` (for SPA routing):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /pdrl-demo/
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /pdrl-demo/index.html [L]
</IfModule>
```

### Nginx

1. Build locally:
```bash
npm run build
```

2. Copy files:
```bash
cp -r dist/* /usr/share/nginx/html/pdrl-demo/
```

3. Configure nginx:
```nginx
location /pdrl-demo {
  alias /usr/share/nginx/html/pdrl-demo;
  try_files $uri $uri/ /pdrl-demo/index.html;
}
```

4. Reload nginx:
```bash
sudo nginx -s reload
```

**Deployment Time**: ~10 minutes

---

## Option 5: Docker Container

**Best for**: Consistent deployment across environments

### Dockerfile

Create `Dockerfile`:
```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

Create `nginx.conf`:
```nginx
server {
  listen 80;
  server_name localhost;
  root /usr/share/nginx/html;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

### Build & Run

```bash
# Build Docker image
docker build -t pdrl-demo .

# Run container
docker run -d -p 8080:80 pdrl-demo

# Access at http://localhost:8080
```

**Deployment Time**: ~5 minutes (after Docker setup)

---

## Post-Deployment Verification

After deploying, verify these items:

- [ ] Homepage loads without errors
- [ ] "Start Demo" button works
- [ ] Simulation completes successfully
- [ ] All animations play smoothly
- [ ] Quality gates update correctly
- [ ] Citations verify properly
- [ ] Metrics display accurately
- [ ] Reset button works
- [ ] Mobile responsive (test on phone)
- [ ] No console errors (F12 > Console)

## Performance Optimization

### After Deployment

1. **Enable Gzip Compression**
   - Most hosts enable by default
   - Reduces bundle size by ~70%

2. **Set Cache Headers**
   - Static assets: 1 year cache
   - HTML: no-cache

3. **CDN (Optional)**
   - Cloudflare (free)
   - AWS CloudFront
   - Fastly

4. **Monitor Performance**
   - Google Lighthouse
   - WebPageTest
   - Chrome DevTools

## Custom Domain Setup

### Vercel
```bash
vercel domains add pdrl-demo.yourdomain.com
# Update DNS records as instructed
```

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records

### GitHub Pages
1. Add `CNAME` file to `public/` directory:
```
pdrl-demo.yourdomain.com
```
2. Update DNS:
```
CNAME  pdrl-demo  username.github.io
```

## SSL/HTTPS

All recommended platforms provide free SSL automatically:

- **Vercel**: Automatic (Let's Encrypt)
- **Netlify**: Automatic (Let's Encrypt)
- **GitHub Pages**: Automatic for github.io domains
- **Self-hosted**: Use Certbot for Let's Encrypt

```bash
# Certbot (Ubuntu/Debian)
sudo apt-get install certbot
sudo certbot --nginx -d pdrl-demo.yourdomain.com
```

## Continuous Deployment

### GitHub Actions + Vercel

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

### GitHub Actions + Netlify

```yaml
name: Deploy to Netlify
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: netlify/actions/cli@master
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
        with:
          args: deploy --dir=dist --prod
```

## Rollback Strategy

### Vercel
```bash
# List deployments
vercel ls

# Rollback to previous
vercel rollback [deployment-url]
```

### Netlify
1. Go to Netlify dashboard
2. Deploys tab
3. Select previous deploy
4. Click "Publish deploy"

### Manual
```bash
# Keep backups of dist/ folder
cp -r dist dist-backup-$(date +%Y%m%d)

# Rollback
rm -rf dist
cp -r dist-backup-YYYYMMDD dist
```

## Monitoring & Analytics

### Add Google Analytics

Edit `index.html`:
```html
<head>
  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  </script>
</head>
```

### Error Tracking

Add Sentry (optional):
```bash
npm install @sentry/react
```

## Troubleshooting Deployment

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### 404 on Routes
- Ensure SPA routing configured (see platform-specific guides above)
- Check base path in `vite.config.js`

### Assets Not Loading
- Verify base URL in build config
- Check CORS headers (for CDN)
- Inspect browser console for errors

### Performance Issues
- Enable gzip compression
- Optimize bundle size: `npm run build -- --analyze`
- Use CDN for static assets

## Security Checklist

- [ ] HTTPS enabled
- [ ] CSP headers configured (optional)
- [ ] No sensitive data in code
- [ ] Dependencies updated: `npm audit`
- [ ] Environment variables secured

## Cost Estimates

| Platform | Free Tier | Paid |
|----------|-----------|------|
| Vercel | Generous (hobby projects) | $20+/month |
| Netlify | 100GB bandwidth/month | $19+/month |
| GitHub Pages | Unlimited (public repos) | Free |
| Self-hosted | $5+/month (VPS) | Varies |

## Support

For deployment issues:

- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **GitHub Pages**: [docs.github.com/pages](https://docs.github.com/pages)

---

**Recommended for Most Users**: Vercel (fastest, easiest, free for hobby)

**Recommended for Organizations**: Netlify or self-hosted

**Deployment Time**: 2-10 minutes depending on platform
