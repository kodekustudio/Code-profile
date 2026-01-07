# KodeKu Studio - Landing Page

Website landing page profesional untuk KodeKu Studio - Jasa Pembuatan Website.

## 🚀 Deployment

### Opsi 1: Netlify (Rekomendasi - Gratis)

1. **Push kode ke GitHub**
2. **Login ke [Netlify](https://netlify.com)**
3. **Klik "New site from Git"**
4. **Pilih repository GitHub Anda**
5. **Konfigurasi build:**
   - Build command: `npm run build`
   - Publish directory: `dist`
6. **Klik "Deploy site"**

Website akan otomatis deploy setiap push ke main branch.

---

### Opsi 2: Vercel (Gratis)

1. **Push kode ke GitHub**
2. **Login ke [Vercel](https://vercel.com)**
3. **Klik "Import Project"**
4. **Pilih repository GitHub Anda**
5. **Vercel akan otomatis detect Vite - klik "Deploy"**

---

### Opsi 3: Shared Hosting (cPanel/Niagahoster/Hostinger)

1. **Build project:**
   ```bash
   npm run build
   ```

2. **Upload semua isi folder `dist/` ke `public_html/`**
   
   Struktur folder harus seperti ini:
   ```
   public_html/
   ├── assets/
   │   ├── index-xxxxx.js
   │   └── index-xxxxx.css
   ├── projects/
   │   └── (project images)
   ├── .htaccess
   ├── _redirects
   ├── favicon.svg
   └── index.html
   ```

3. **Pastikan `.htaccess` sudah ter-upload** (file ini penting untuk SPA routing)

4. **Set permissions jika perlu:**
   - Folders: 755
   - Files: 644

---

### Opsi 4: GitHub Pages (Gratis)

1. **Update `vite.config.js`:**
   ```js
   export default defineConfig({
     plugins: [react()],
     base: '/nama-repo/', // ganti dengan nama repository
   })
   ```

2. **Build dan deploy:**
   ```bash
   npm run build
   npx gh-pages -d dist
   ```

---

## 📁 Struktur Build Output

Setelah `npm run build`, folder `dist/` berisi:

```
dist/
├── assets/
│   ├── index-[hash].js     # JavaScript bundle (~83 KB gzip)
│   └── index-[hash].css    # CSS bundle (~26 KB)
├── projects/
│   └── ...                  # Project images
├── .htaccess                # Apache config (untuk shared hosting)
├── _redirects               # Netlify redirects
├── favicon.svg              # Favicon
└── index.html               # Entry point
```

---

## 🌐 Custom Domain

### Netlify:
1. Site Settings → Domain Management → Add custom domain
2. Update DNS records sesuai petunjuk Netlify

### Vercel:
1. Settings → Domains → Add
2. Ikuti petunjuk DNS configuration

### Shared Hosting:
- Domain sudah terhubung langsung ke `public_html`

---

## 🔧 Environment

- **Node.js**: ≥18.x
- **npm**: ≥9.x
- **Framework**: React 19 + Vite 7
- **Styling**: TailwindCSS 3.4

---

## 📝 Catatan Penting

1. **SEO sudah dikonfigurasi** - Meta tags, Open Graph, dan Twitter Cards sudah siap
2. **SPA Routing** - `.htaccess` dan `_redirects` menangani client-side routing
3. **Caching** - Static assets di-cache untuk performa optimal
4. **Security Headers** - Sudah dikonfigurasi di `.htaccess` dan `netlify.toml`

---

## 📧 Kontak

**KodeKu Studio**
- Email: kodekustudio@gmail.com
- WhatsApp: +62 857 5581 2348
