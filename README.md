# Suitmedia Ideas Portal

Project tes teknis magang Frontend Developer di Suitmedia. Dibangun dengan Next.js 16 (App Router) dan JavaScript murni (`.js`/`.jsx` + JSDoc), mengambil data langsung dari API Suitmedia lewat proxy internal berbasis Axios.

- **Live Demo (Vercel):** https://project-test-aryo.vercel.app
- **Repository (GitLab):** https://gitlab.com/machfudzaryo/project-test-aryo

## Fitur Utama

### 1. Smart Fixed Header

- Posisi `fixed` di bagian atas dengan warna solid `#FF6600` saat berada di atas halaman.
- Otomatis menghilang ke atas ketika user scroll ke bawah, lalu muncul kembali dengan background sedikit transparan (`backdrop-blur`) saat scroll ke atas.
- Menggunakan logo resmi Suitmedia (`/site-logo.webp`), lengkap dengan favicon (`/favicon.png`) dan apple icon (`/apple-icon.png`).
- Indikator menu aktif mengikuti halaman yang sedang dibuka (`/` otomatis diarahkan ke `/ideas`, halaman `/work`, `/about`, `/services`, `/careers`, dan `/contact` disediakan sebagai halaman placeholder supaya navigasi tetap jalan penuh).
- Tampilan mobile dilengkapi menu drawer yang bisa ditutup dengan klik di luar, klik menu, atau tombol `Escape`.

### 2. Banner CMS-Ready & Parallax

- Area bawah banner dibuat miring secara otomatis memakai SVG overlay, jadi gambar persegi panjang apa pun bisa langsung dipakai tanpa perlu diedit miring dulu.
- Efek parallax pakai `motion/react` (`useScroll` + `useTransform`): gambar latar bergerak lebih lambat, sementara teks tetap tajam dan meluncur masuk/keluar dari balik potongan miring putih di bagian bawah banner.
- Mendukung `prefers-reduced-motion` secara otomatis lewat `<MotionConfig reducedMotion="user">`.
- Konfigurasi banner terpusat di `src/config/banner.js` (bisa diatur dari env variable CMS maupun dicoba langsung lewat URL query `?bannerUrl=`).

### 3. Daftar Artikel Ideas & Persistensi State

- Menampilkan status urutan item sesuai halaman aktif, contoh: `Showing 1 - 10 of 274`.
- Dropdown custom bergaya shadcn/ui (lengkap dengan animasi, ikon centang, dan navigasi keyboard):
  - **Show per page:** `10`, `20`, `50`
  - **Sort by:** `Newest` (`-published_at`) dan `Oldest` (`published_at`)
- Mengubah jumlah item per halaman atau urutan otomatis mengembalikan halaman ke `1` supaya tidak nyasar ke halaman kosong.
- State `page`, `size`, dan `sort` disimpan di URL query params (misalnya `/ideas?page=2&size=20&sort=published_at`). Kalau halaman di-refresh atau URL di-share, tampilannya tetap sama dan tombol Back/Forward browser tetap jalan.
- Parameter query yang tidak valid (contoh: `?page=0&size=99&sort=ngasal`) dinormalisasi dengan aman ke nilai default.

### 4. Kartu Artikel, Skeleton Loading & Halaman Detail

- Grid responsif: 4 kolom di desktop, 2 kolom di tablet, 1 kolom di mobile.
- Semua thumbnail memakai rasio konsisten `4:3` (`aspect-[4/3]`, `object-cover`) dan `loading="lazy"`.
- Judul artikel dibatasi maksimal 3 baris dengan ellipsis (`line-clamp-3`).
- Skeleton loading disiapkan untuk kartu, bar kontrol, pagination, thumbnail saat gambar dimuat, sampai halaman detail artikel (`/ideas/[slug]`).
- Klik kartu membuka halaman detail `/ideas/[slug]` yang merender HTML artikel setelah disanitasi di server.

## Tech Stack

- **Framework:** Next.js 16.5.3 (App Router, Turbopack, Cache Components & Partial Prerender)
- **Library UI:** React 19.3.1
- **Bahasa:** JavaScript (ES2022+ dengan JSDoc)
- **Styling:** Tailwind CSS 4.3.3
- **HTTP Client:** Axios
- **Animasi:** Motion (`motion/react`)
- **Ikon:** Lucide React

## Arsitektur API Proxy & Catatan Teknis

Semua request ke backend Suitmedia (`https://suitmedia-backend.suitdev.com/api`) melewati Route Handler internal supaya aman dari masalah CORS dan parameter tetap tervalidasi:

| Endpoint Internal       | Fungsi                                                                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `GET /api/ideas`        | Proxy daftar artikel (menerima `page`/`size` atau `page[number]`/`page[size]`, serta `sort`), dilengkapi header `Cache-Control`.     |
| `GET /api/ideas/[slug]` | Proxy detail artikel berdasarkan `slug` (validasi format slug, mengembalikan `400` jika tidak valid dan `404` jika tidak ditemukan). |

Pemisahan instance Axios ada di `src/lib/axios.js` dan `src/lib/suitmedia-client.js`:

- `apiClient` (`src/lib/axios.js`, client-side, `baseURL: "/api"`): dipakai di `src/services/idea.service.js` dan hook `src/hooks/use-ideas-filter.js` dengan `AbortController` agar request lama batal otomatis kalau user cepat-cepat ganti filter.
- `suitmediaClient` (`src/lib/suitmedia-client.js`, server-only): dipakai oleh `src/services/idea.server.js` dan Route Handler dengan base URL dari env `SUITMEDIA_API_BASE_URL` (tidak masuk ke bundle browser), header default `Accept: application/json`, dan timeout `15 detik`.

Optimasi payload:

- Di endpoint list `/api/ideas`, field HTML `content` yang cukup besar dihapus setelah URL gambar fallback diekstrak di server. Field `content` yang sudah disanitasi hanya dikirim di halaman detail `/api/ideas/[slug]`.
- Di halaman detail, `React.cache()` dipakai agar `generateMetadata` dan komponen halaman berbagi satu request upstream yang sama.

### Catatan Gambar `assets.suitdev.com` (HTTP 403)

Saat pengujian langsung ke API Suitmedia, domain aset thumbnail `assets.suitdev.com` mengembalikan `HTTP 403 Forbidden (S3 AccessDenied)`. Supaya tidak ada kartu yang menampilkan ikon gambar rusak, aplikasi menerapkan fallback berjenjang:

1. `medium_image[0].url`
2. `small_image[0].url`
3. URL `<img>` valid pertama yang ditemukan di isi HTML artikel (misalnya dari `suitmedia.static-assets.id`)
4. Placeholder lokal `/images/idea-placeholder.svg`

## Cara Uji Ganti Gambar Banner (CMS-Ready)

1. **Langsung lewat URL query** (tidak perlu ubah kode):

   ```text
   /ideas?bannerUrl=https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600
   ```

   Parameter `bannerUrl` divalidasi supaya hanya menerima protokol `http:`, `https:`, atau path lokal `/`. Input berbahaya seperti `javascript:alert(1)` otomatis ditolak dan kembali ke banner default.

2. **Lewat environment variables** (tambahkan di `.env.local` atau pengaturan Vercel):
   ```env
   NEXT_PUBLIC_BANNER_IMAGE_URL=https://contoh-domain.com/banner.jpg
   NEXT_PUBLIC_BANNER_TITLE=Ideas
   NEXT_PUBLIC_BANNER_SUBTITLE=Where all our great things begin
   ```

## Struktur Folder

```text
public/
  apple-icon.png                  # Ikon Apple Touch
  favicon.png                     # Favicon situs
  site-logo.webp                  # Logo resmi Suitmedia
  images/
    idea-placeholder.svg          # Fallback thumbnail 4:3
    ideas-banner-default.svg      # Background banner default

src/
  app/
    api/ideas/
      route.js                    # Proxy list artikel (Axios)
      [slug]/route.js             # Proxy detail artikel by slug (Axios)
    ideas/
      loading.jsx                 # Loading route daftar Ideas
      page.jsx                    # Halaman utama Ideas
      [slug]/
        loading.jsx               # Loading route detail artikel
        page.jsx                  # Halaman detail artikel
    work/page.jsx                 # Placeholder Work
    about/page.jsx                # Placeholder About
    services/page.jsx             # Placeholder Services
    careers/page.jsx              # Placeholder Careers
    contact/page.jsx              # Placeholder Contact
    globals.css                   # Design tokens Tailwind 4 & styling .idea-prose
    layout.jsx                    # Root layout, font, metadata ikon, skip link
    loading.jsx                   # Loading fallback global
    not-found.jsx                 # Halaman 404 kustom
    page.jsx                      # Redirect "/" ke "/ideas"
  components/
    features/ideas/               # Komponen khusus fitur Ideas (banner, card, controls, grid, pagination, detail, skeletons)
    layout/                       # Header, Footer, MotionProvider
    shared/                       # EmptyState, ErrorState, PlaceholderPage
    ui/                           # Button, Select (popover ala shadcn), Skeleton
  config/
    banner.js                     # Config default banner & resolver ?bannerUrl=
    site.js                       # Info situs & daftar menu navigasi
  hooks/
    use-ideas-filter.js           # Sinkronisasi URL query & fetch Axios + AbortController
    use-scroll-header.js          # Deteksi arah scroll header (passive listener)
  lib/
    axios.js                      # Instance Axios client (apiClient)
    constants.js                  # Opsi size, sort, timeout, path default
    sanitize.js                   # Sanitasi URL banner & HTML konten artikel
    suitmedia-client.js           # Instance Axios server-only (baca env SUITMEDIA_API_BASE_URL)
    utils.js                      # Helper normalisasi query, format tanggal, fallback gambar, pagination
  services/
    idea.server.js                # Service upstream server-only (fetch API Suitmedia & React.cache)
    idea.service.js               # Service client (panggil proxy internal /api)
```

## Cara Menjalankan di Lokal

1. Pastikan Node.js 20+ sudah terpasang.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Salin `.env.example` menjadi `.env.local` (opsional, ada default fallback ke URL API Suitmedia):
   ```bash
   cp .env.example .env.local
   ```
4. Jalankan server development:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:3000` di browser (otomatis diarahkan ke `/ideas`).

Perintah lain yang tersedia:

```bash
npm run lint     # Cek ESLint
npm run build    # Build produksi
npm run start    # Jalankan hasil build produksi
```

## Checklist Sebelum Push ke GitLab & Deploy Vercel

- Pastikan tidak ada file sisa yang tidak perlu di folder `public/` sebelum di-commit.
- Jalankan `npm run lint` dan `npm run build` di lokal untuk memastikan build produksi aman (matikan dulu `npm run dev` sebelum `npm run build` supaya cache `.next` tidak bentrok di Windows).
- Push source code ke repository GitLab dengan akses yang bisa dibuka reviewer.
- Import repository ke Vercel (preset Next.js terdeteksi otomatis, tanpa konfigurasi tambahan yang rumit).
- Setelah live, cek tautan Vercel dan GitLab lewat mode incognito, lalu isi kedua link tersebut di bagian atas README ini.
