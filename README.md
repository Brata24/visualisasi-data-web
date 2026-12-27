# Dashboard Data Kendaraan Motor dan Mobil Indonesia Tahun 2025

Aplikasi dashboard visualisasi data berbasis web menggunakan **HTML, CSS, JavaScript**, dan **Chart.js** yang menyajikan statistik resmi kendaraan bermotor (sepeda motor dan mobil) di Indonesia sepanjang tahun **2025**.

## Sumber Dataset Asli (Tahun 2025)

Seluruh data pada repositori ini berasal dari publikasi terbuka resmi (bukan data *dummy*):

1. **Badan Pusat Statistik (BPS) — Sumber: Korlantas Polri (2025)**
   - Publikasi: *Jumlah Kendaraan Bermotor Menurut Provinsi dan Jenis Kendaraan (unit), 2025* (38 Provinsi, total **172.938.093 unit**)
   - Tautan Resmi: https://www.bps.go.id/id/statistics-table/3/VjJ3NGRGa3dkRk5MTlU1bVNFOTVVbmQyVURSTVFUMDkjMyMwMDAw/jumlah-kendaraan-bermotor-menurut-provinsi-dan-jenis-kendaraan--unit-.html?year=2025
   - File CSV: [`data/bps_populasi_kendaraan_provinsi_2025.csv`](data/bps_populasi_kendaraan_provinsi_2025.csv)

2. **Asosiasi Industri Sepedamotor Indonesia — AISI (2025)**
   - Publikasi: *Statistic Distribution — Domestic Motorcycle Sales Januari–Desember 2025* (total **6.412.769 unit**)
   - Tautan Resmi: https://www.aisi.or.id/statistic/
   - File CSV: [`data/aisi_gaikindo_penjualan_bulanan_2025.csv`](data/aisi_gaikindo_penjualan_bulanan_2025.csv)

3. **Gabungan Industri Kendaraan Bermotor Indonesia — GAIKINDO (2025)**
   - Publikasi: *Indonesian Automobile Industry Data — Wholesales Januari–Desember 2025* (total **803.687 unit**, *retail sales* **833.692 unit**)
   - Tautan Resmi: https://www.gaikindo.or.id/indonesian-automobile-industry-data/
   - File CSV: [`data/gaikindo_top10_merek_mobil_2025.csv`](data/gaikindo_top10_merek_mobil_2025.csv)

## Visualisasi yang Tersedia (Chart.js)

1. **Line Chart:** Tren distribusi bulanan sepeda motor domestik (AISI) dan mobil *wholesales* (GAIKINDO) periode Januari–Desember 2025.
2. **Pie Chart:** Proporsi populasi kendaraan bermotor nasional berdasarkan jenis kendaraan (BPS 2025) serta komposisi pangsa pasar merek mobil (GAIKINDO 2025).
3. **Bar Chart (Vertikal):** Perbandingan populasi sepeda motor dan mobil penumpang antarprovinsi dengan filter wilayah kepulauan.
4. **Bar Chart (Horizontal):** Perbandingan 10 merek mobil terlaris di Indonesia sepanjang tahun 2025.

## Cara Menjalankan Secara Lokal

Buka langsung file `index.html` menggunakan browser, atau jalankan static server sederhana:

```bash
npx serve .
```

## Panduan Deployment ke GitHub & Vercel

1. Inisialisasi Git dan *push* ke repositori GitHub Anda:
   ```bash
   git init
   git add .
   git commit -m "feat: dashboard visualisasi data kendaraan Indonesia 2025"
   git branch -M main
   git remote add origin https://github.com/<username>/<nama-repo>.git
   git push -u origin main
   ```
2. Buka [vercel.com](https://vercel.com), login menggunakan akun GitHub, lalu klik **Add New... -> Project**.
3. Pilih repositori GitHub yang baru dibuat, biarkan **Framework Preset: Other** dan **Root Directory: `./`**, lalu klik **Deploy**.
4. Setelah selesai, uji URL publik `https://<nama-project>.vercel.app` melalui browser desktop dan smartphone.
