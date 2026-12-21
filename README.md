# 🌐 Kişisel Portfolyo Sitesi

Yetenekleri, projeleri ve iletişim bilgilerini tek sayfada sunan, saf **HTML, CSS ve JavaScript** ile geliştirilmiş responsive kişisel portfolyo sitesi. Herhangi bir framework veya build aracı gerektirmez.

## ✨ Özellikler

- 📄 Tek sayfa yapı: **Ana Sayfa · Yetenekler · Projeler · Hakkımda · İletişim**
- 📱 Responsive tasarım ve mobil hamburger menü
- 🎞️ `IntersectionObserver` ile kaydırırken beliren (fade-in) animasyonlar
- 🧭 Yumuşak kaydırma ve "yukarı çık" butonu
- 📎 İndirilebilir CV (PDF)
- 🔗 GitHub ve LinkedIn bağlantıları

## 🧰 Teknolojiler

- HTML5, CSS3, Vanilla JavaScript
- [Google Fonts](https://fonts.google.com/) (Inter, Outfit)
- [Font Awesome 6](https://fontawesome.com/) ikonları

## ▶️ Çalıştırma

```bash
git clone https://github.com/YunusNakkas/Kisisel-Portfolyo-Sitesi.git
cd Kisisel-Portfolyo-Sitesi
```

`index.html` dosyasını tarayıcıda açmanız yeterli. Alternatif olarak VS Code'daki **Live Server** eklentisiyle ya da basit bir yerel sunucuyla çalıştırabilirsiniz:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 🗂️ Proje Yapısı

```
Kisisel-Portfolyo-Sitesi/
├── index.html          # Sayfa içeriği
├── styles/index.css    # Stiller ve responsive düzen
├── scripts/main.js     # Menü, animasyonlar, kaydırma davranışları
└── *.pdf               # CV
```

## 🚀 Yayına Alma

Site statik olduğu için **GitHub Pages**, Netlify veya Vercel üzerinde ek ayar gerektirmeden yayınlanabilir. GitHub Pages için: *Settings → Pages → Branch: `main` / root*.
