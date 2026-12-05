# IboQand — Qandolat Atelyesi (React + Vite)

**IboQand** qandolat do'koni uchun zamonaviy, gradientsiz, Dark/Light rejimli va 4 tilli (`UZ`, `RU`, `EN`, `IT`) veb-ilova.

## Asosiy imkoniyatlar
- **5 ta sahifa**: Bosh sahifa (`#home`), Katalog (`#catalog`), Sevimlilar (`#favorites`), Atelye & Aloqa (`#atelier`), Admin panel (`#admin`).
- **3 ta komponent**: `Header.jsx`, `Footer.jsx`, `ProductCard.jsx`.
- **Dark Mode / Light Mode**: `localStorage` da saqlanadi.
- **4 ta til**: O'zbekcha (`uz`), Ruscha (`ru`), Inglizcha (`en`), Italyancha (`it`).
- **Admin panel**: Login modali (`login: salom`, `parol: 0000`) orqali kirib mahsulot qo'shish, tahrirlash va o'chirish.

## GitHub va Vercel'ga yuklash

### 1. GitHub'ga yuklash
```bash
git init
git add .
git commit -m "feat: IboQand confectionery storefront"
git branch -M main
git remote add origin https://github.com/<username>/iboqand.git
git push -u origin main
```

### 2. Vercel'ga deploy qilish
1. [vercel.com](https://vercel.com) saytiga kiring va GitHub repozitoriyni ulang.
2. **Framework Preset**: `Vite`
3. **Build Command**: `npm run build`
4. **Output Directory**: `dist`
5. `vercel.json` fayli SPA yo'nalishlarini avtomatik boshqaradi.
