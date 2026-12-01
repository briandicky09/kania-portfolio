<div align="center">

<img src="public/favicon.svg" alt="Kania Portfolio Logo" width="84" />

<h3>Kania Portfolio — Personal Web Developer Portfolio (React + GSAP + Lenis)</h3>

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/Motion-GSAP_%2B_Lenis-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com)
[![License](https://img.shields.io/badge/License-MIT-2563EB?style=for-the-badge)](LICENSE)

<p>
  <a href="#fitur-utama">Fitur Utama</a> •
  <a href="#alur-halaman">Alur Halaman</a> •
  <a href="#tech-stack--struktur">Tech Stack</a> •
  <a href="#cara-menjalankan">Cara Menjalankan</a>
</p>

</div>

---

## Tentang Project

**Kania Portfolio** adalah situs web portofolio pribadi berbasis **React 18 + Vite + Tailwind CSS** untuk menampilkan profil, pengalaman, layanan, penghargaan, serta studi kasus proyek pengembangan web (termasuk proyek *AbsensiKu — Sistem Absensi Kegiatan*) dengan animasi transisi halus menggunakan **GSAP ScrollTrigger** dan **Lenis Smooth Scroll**.

---

## Fitur Utama

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Seksi Beranda &amp; Pengalaman Visual</h3>
      <ul>
        <li><b>Preloader &amp; Custom Cursor</b>: Layar pembuka animasi (<code>Preloader.jsx</code>) dan kursor interaktif (<code>Cursor.jsx</code>).</li>
        <li><b>Seksi Profil Lengkap</b>: Komponen modular untuk <code>Hero</code>, <code>Role</code>, <code>About</code>, <code>Services</code>, <code>Experience</code>, <code>Awards</code>, dan <code>Contact</code>.</li>
        <li><b>Animasi GSAP + Lenis</b>: Scroll halus dan transisi berbasis ScrollTrigger terpusat di <code>App.jsx</code>.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Galeri Proyek, Routing &amp; SEO</h3>
      <ul>
        <li><b>Halaman Detail Proyek</b>: Routing dinamis melalui <code>react-router-dom</code> ke <code>ProjectPage.jsx</code> dengan galeri tangkapan layar proyek.</li>
        <li><b>Data Terpusat (<code>src/data.js</code>)</b>: Seluruh konfigurasi profil, daftar proyek, dan metadata dikelola di satu sumber data.</li>
        <li><b>Metadata &amp; Siap Deploy</b>: Memakai <code>react-helmet-async</code> untuk head metadata serta dikonfigurasi dengan <code>vercel.json</code>.</li>
      </ul>
    </td>
  </tr>
</table>

---

## Alur Halaman

```mermaid
flowchart LR
    A["Preloader &amp; NavBar"] --> B["Homepage\nHero · About · Services · Works · Contact"]
    B --> C["Detail Proyek\nProjectPage (/project/:slug)"]
    C --> D["Tautan Eksternal\nGitHub Repository &amp; Kontak"]
```

---

## Tech Stack &amp; Struktur

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework &amp; Build** | React `18.3` • Vite `5.4` • React Router DOM `^6.28` |
| **Styling &amp; Ikon** | Tailwind CSS `3.4` • `@iconify/react` (`^4.1`) • Custom Fonts (`CabinetGrotesk`, `GeneralSans`) |
| **Animasi &amp; Head** | GSAP (`^3.12`) • Lenis (`^1.1`) • `react-helmet-async` |
| **Deployment** | Vercel ([vercel.json](vercel.json)) |

<details>
<summary><b>Struktur Direktori <code>src/</code></b></summary>

```text
kania-portfolio/
├── public/                      # favicon.svg, profile.webp & preview proyek
├── src/
│   ├── assets/                  # fonts/, icons/ & images/
│   ├── components/
│   │   ├── homepage/            # Hero, Role, About, Services, Works, Experience, Awards, Contact
│   │   ├── ui/                  # Preloader, NavBar, Cursor, Heading, Projects, Footer
│   │   └── ProjectPage.jsx
│   ├── data.js                  # Konfigurasi profil & proyek
│   ├── App.jsx & main.jsx
├── package.json & tailwind.config.js & vite.config.js
└── LICENSE                      # MIT License
```

</details>

---

## Cara Menjalankan

```powershell
git clone https://github.com/briandicky09/kania-portfolio.git
cd kania-portfolio
npm install
npm run dev      # http://localhost:5173
# Build produksi:
npm run build
```

<div align="center">
  <br />
  <img src="public/favicon.svg" alt="Portfolio Icon" width="36" />
  <br />
  <sub>Built with React 18, GSAP, Lenis &amp; Tailwind CSS</sub>
</div>
