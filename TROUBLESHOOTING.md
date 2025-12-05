# Troubleshooting - Styling Tidak Muncul

Jika styling TailwindCSS tidak muncul, ikuti langkah-langkah berikut:

## 1. Pastikan Dependencies Terinstall
```bash
cd portfolio
npm install
```

## 2. Clear Vite Cache
```bash
# Hapus folder node_modules/.vite jika ada
rm -rf node_modules/.vite
# Atau di Windows PowerShell:
Remove-Item -Recurse -Force node_modules\.vite -ErrorAction SilentlyContinue
```

## 3. Restart Dev Server
```bash
# Stop dev server (Ctrl+C)
# Kemudian jalankan lagi:
npm run dev
```

## 4. Pastikan Browser Cache Clear
- Tekan Ctrl+Shift+R (Windows/Linux) atau Cmd+Shift+R (Mac) untuk hard refresh
- Atau buka DevTools > Network > Enable "Disable cache"

## 5. Verifikasi File Konfigurasi
Pastikan file-file berikut ada dan benar:
- ✅ `tailwind.config.js` - Konfigurasi TailwindCSS
- ✅ `postcss.config.js` - Konfigurasi PostCSS
- ✅ `src/index.css` - Mengandung `@tailwind` directives
- ✅ `src/main.jsx` - Mengimport `./index.css`

## 6. Test TailwindCSS
Jika masih tidak bekerja, coba tambahkan class TailwindCSS langsung di App.jsx:
```jsx
<div className="bg-red-500 text-white p-4">
  Test TailwindCSS
</div>
```

Jika ini tidak muncul dengan styling merah, berarti TailwindCSS belum ter-compile dengan benar.

## 7. Rebuild Project
```bash
npm run build
npm run preview
```

Jika masih ada masalah, coba:
```bash
# Hapus node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

