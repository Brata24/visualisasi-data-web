/**
 * Dataset Resmi Kendaraan Bermotor (Sepeda Motor & Mobil) Indonesia Tahun 2025
 *
 * Sumber Primer:
 * 1. Badan Pusat Statistik (BPS) / Korlantas Polri (2025)
 *    "Jumlah Kendaraan Bermotor Menurut Provinsi dan Jenis Kendaraan (unit), 2025"
 *    https://www.bps.go.id/id/statistics-table/3/VjJ3NGRGa3dkRk5MTlU1bVNFOTVVbmQyVURSTVFUMDkjMyMwMDAw/jumlah-kendaraan-bermotor-menurut-provinsi-dan-jenis-kendaraan--unit-.html?year=2025
 *
 * 2. Asosiasi Industri Sepedamotor Indonesia - AISI (2025)
 *    "Statistic Distribution: Domestic Motorcycle Sales Januari - Desember 2025"
 *    https://www.aisi.or.id/statistic/
 *
 * 3. Gabungan Industri Kendaraan Bermotor Indonesia - GAIKINDO (2025)
 *    "Indonesian Automobile Industry Data - Wholesales Januari - Desember 2025"
 *    https://www.gaikindo.or.id/indonesian-automobile-industry-data/
 */

window.VEHICLE_DATA_2025 = {
  metadata: {
    tahun: 2025,
    cakupan: "Nasional (38 Provinsi Indonesia)",
    totalPopulasiNasional: {
      sepedaMotor: 145247420,
      mobilPenumpang: 20907972,
      truk: 6474088,
      bus: 308613,
      total: 172938093
    },
    totalPenjualan2025: {
      sepedaMotorDomestikAisi: 6412769,
      sepedaMotorDomestik2024: 6333310,
      pertumbuhanMotorPersen: 1.25,
      mobilWholesalesGaikindo: 803687,
      mobilRetailGaikindo: 833692,
      mobilWholesales2024: 865723,
      pertumbuhanMobilPersen: -7.17
    },
    sumber: [
      {
        id: "bps",
        lembaga: "Badan Pusat Statistik (BPS) — Sumber: Korlantas Polri",
        judul: "Jumlah Kendaraan Bermotor Menurut Provinsi dan Jenis Kendaraan (unit), 2025",
        url: "https://www.bps.go.id/id/statistics-table/3/VjJ3NGRGa3dkRk5MTlU1bVNFOTVVbmQyVURSTVFUMDkjMyMwMDAw/jumlah-kendaraan-bermotor-menurut-provinsi-dan-jenis-kendaraan--unit-.html?year=2025",
        fileCsv: "data/bps_populasi_kendaraan_provinsi_2025.csv",
        catatan: "Mencakup kendaraan sipil terdaftar pada Korlantas Polri di 38 provinsi (tidak termasuk kendaraan dinas TNI/Polri dan Korps Diplomatik)."
      },
      {
        id: "aisi",
        lembaga: "Asosiasi Industri Sepedamotor Indonesia (AISI)",
        judul: "Statistik Distribusi Penjualan Sepeda Motor Domestik Januari–Desember 2025",
        url: "https://www.aisi.or.id/statistic/",
        fileCsv: "data/aisi_gaikindo_penjualan_bulanan_2025.csv",
        catatan: "Realisasi distribusi domestik anggota AISI sepanjang Januari–Desember 2025 sebesar 6.412.769 unit."
      },
      {
        id: "gaikindo",
        lembaga: "Gabungan Industri Kendaraan Bermotor Indonesia (GAIKINDO)",
        judul: "Indonesian Automobile Industry Data — Wholesales Januari–Desember 2025",
        url: "https://www.gaikindo.or.id/indonesian-automobile-industry-data/",
        fileCsv: "data/gaikindo_top10_merek_mobil_2025.csv",
        catatan: "Distribusi pabrik ke diler (wholesales) mobil nasional Januari–Desember 2025 sebesar 803.687 unit (retail sales: 833.692 unit)."
      }
    ]
  },

  penjualanBulanan: [
    { bulanKe: 1, bulan: "Januari", singkat: "Jan", motor: 560301, mobil: 62084 },
    { bulanKe: 2, bulan: "Februari", singkat: "Feb", motor: 581277, mobil: 72356 },
    { bulanKe: 3, bulan: "Maret", singkat: "Mar", motor: 541684, mobil: 71099 },
    { bulanKe: 4, bulan: "April", singkat: "Apr", motor: 406691, mobil: 52108 },
    { bulanKe: 5, bulan: "Mei", singkat: "Mei", motor: 505350, mobil: 60697 },
    { bulanKe: 6, bulan: "Juni", singkat: "Jun", motor: 509326, mobil: 58363 },
    { bulanKe: 7, bulan: "Juli", singkat: "Jul", motor: 587048, mobil: 60837 },
    { bulanKe: 8, bulan: "Agustus", singkat: "Agu", motor: 578041, mobil: 61771 },
    { bulanKe: 9, bulan: "September", singkat: "Sep", motor: 567173, mobil: 62090 },
    { bulanKe: 10, bulan: "Oktober", singkat: "Okt", motor: 590362, mobil: 74051 },
    { bulanKe: 11, bulan: "November", singkat: "Nov", motor: 523591, mobil: 74131 },
    { bulanKe: 12, bulan: "Desember", singkat: "Des", motor: 461925, mobil: 94100 }
  ],

  merekMobilTop10: [
    { peringkat: 1, merek: "Toyota", asal: "Jepang", unit: 250431, pangsa: 31.16 },
    { peringkat: 2, merek: "Daihatsu", asal: "Jepang", unit: 130677, pangsa: 16.26 },
    { peringkat: 3, merek: "Mitsubishi Motors", asal: "Jepang", unit: 71781, pangsa: 8.93 },
    { peringkat: 4, merek: "Suzuki", asal: "Jepang", unit: 66345, pangsa: 8.26 },
    { peringkat: 5, merek: "Honda", asal: "Jepang", unit: 56500, pangsa: 7.03 },
    { peringkat: 6, merek: "BYD", asal: "Tiongkok", unit: 46711, pangsa: 5.81 },
    { peringkat: 7, merek: "Mitsubishi Fuso", asal: "Jepang", unit: 25235, pangsa: 3.14 },
    { peringkat: 8, merek: "Isuzu", asal: "Jepang", unit: 25121, pangsa: 3.13 },
    { peringkat: 9, merek: "Chery", asal: "Tiongkok", unit: 19391, pangsa: 2.41 },
    { peringkat: 10, merek: "Hyundai", asal: "Korea Selatan", unit: 19007, pangsa: 2.36 },
    { peringkat: 11, merek: "Merek Lainnya", asal: "Campuran", unit: 92488, pangsa: 11.51 }
  ],

  provinsi: [
    { provinsi: "Aceh", pulau: "Sumatera", mobilPenumpang: 223567, bus: 3021, truk: 81937, sepedaMotor: 2590309, total: 2898834 },
    { provinsi: "Sumatera Utara", pulau: "Sumatera", mobilPenumpang: 872015, bus: 10541, truk: 333530, sepedaMotor: 7169777, total: 8385863 },
    { provinsi: "Sumatera Barat", pulau: "Sumatera", mobilPenumpang: 386835, bus: 4959, truk: 134595, sepedaMotor: 2584223, total: 3110612 },
    { provinsi: "Riau", pulau: "Sumatera", mobilPenumpang: 472776, bus: 6225, truk: 256187, sepedaMotor: 4288370, total: 5023558 },
    { provinsi: "Jambi", pulau: "Sumatera", mobilPenumpang: 227145, bus: 33720, truk: 152952, sepedaMotor: 2582655, total: 2996472 },
    { provinsi: "Sumatera Selatan", pulau: "Sumatera", mobilPenumpang: 478605, bus: 7457, truk: 356840, sepedaMotor: 3763804, total: 4606706 },
    { provinsi: "Bengkulu", pulau: "Sumatera", mobilPenumpang: 134151, bus: 995, truk: 57412, sepedaMotor: 1128153, total: 1320711 },
    { provinsi: "Lampung", pulau: "Sumatera", mobilPenumpang: 370097, bus: 3734, truk: 203540, sepedaMotor: 3852887, total: 4430258 },
    { provinsi: "Kep. Bangka Belitung", pulau: "Sumatera", mobilPenumpang: 101724, bus: 1316, truk: 54248, sepedaMotor: 1123495, total: 1280783 },
    { provinsi: "Kepulauan Riau", pulau: "Sumatera", mobilPenumpang: 244363, bus: 2787, truk: 42196, sepedaMotor: 1397762, total: 1687108 },
    { provinsi: "DKI Jakarta", pulau: "Jawa", mobilPenumpang: 2336960, bus: 37981, truk: 527841, sepedaMotor: 9376276, total: 12279058 },
    { provinsi: "Jawa Barat", pulau: "Jawa", mobilPenumpang: 2980773, bus: 36679, truk: 779518, sepedaMotor: 24260590, total: 28057560 },
    { provinsi: "Jawa Tengah", pulau: "Jawa", mobilPenumpang: 1741611, bus: 39734, truk: 700639, sepedaMotor: 19838639, total: 22320623 },
    { provinsi: "DI Yogyakarta", pulau: "Jawa", mobilPenumpang: 403714, bus: 4842, truk: 78057, sepedaMotor: 2948478, total: 3435091 },
    { provinsi: "Jawa Timur", pulau: "Jawa", mobilPenumpang: 5588804, bus: 48012, truk: 816582, sepedaMotor: 20246077, total: 26699475 },
    { provinsi: "Banten", pulau: "Jawa", mobilPenumpang: 1066756, bus: 13883, truk: 252329, sepedaMotor: 7499678, total: 8832646 },
    { provinsi: "Bali", pulau: "Bali & Nusa Tenggara", mobilPenumpang: 569311, bus: 16611, truk: 195797, sepedaMotor: 4756197, total: 5537916 },
    { provinsi: "Nusa Tenggara Barat", pulau: "Bali & Nusa Tenggara", mobilPenumpang: 132806, bus: 3297, truk: 99754, sepedaMotor: 2244140, total: 2479997 },
    { provinsi: "Nusa Tenggara Timur", pulau: "Bali & Nusa Tenggara", mobilPenumpang: 80827, bus: 3381, truk: 74550, sepedaMotor: 1061305, total: 1220063 },
    { provinsi: "Kalimantan Barat", pulau: "Kalimantan", mobilPenumpang: 208654, bus: 1940, truk: 131759, sepedaMotor: 3181143, total: 3523496 },
    { provinsi: "Kalimantan Tengah", pulau: "Kalimantan", mobilPenumpang: 145990, bus: 2027, truk: 96453, sepedaMotor: 1644478, total: 1888948 },
    { provinsi: "Kalimantan Selatan", pulau: "Kalimantan", mobilPenumpang: 290821, bus: 4223, truk: 168410, sepedaMotor: 2896477, total: 3359931 },
    { provinsi: "Kalimantan Timur", pulau: "Kalimantan", mobilPenumpang: 365121, bus: 7828, truk: 235359, sepedaMotor: 3209385, total: 3817693 },
    { provinsi: "Kalimantan Utara", pulau: "Kalimantan", mobilPenumpang: 28488, bus: 334, truk: 20685, sepedaMotor: 362141, total: 411648 },
    { provinsi: "Sulawesi Utara", pulau: "Sulawesi", mobilPenumpang: 174059, bus: 1704, truk: 81259, sepedaMotor: 1005472, total: 1262494 },
    { provinsi: "Sulawesi Tengah", pulau: "Sulawesi", mobilPenumpang: 127088, bus: 1214, truk: 67817, sepedaMotor: 1470064, total: 1666183 },
    { provinsi: "Sulawesi Selatan", pulau: "Sulawesi", mobilPenumpang: 660750, bus: 6123, truk: 249085, sepedaMotor: 4719350, total: 5635308 },
    { provinsi: "Sulawesi Tenggara", pulau: "Sulawesi", mobilPenumpang: 205394, bus: 496, truk: 57324, sepedaMotor: 1073231, total: 1336445 },
    { provinsi: "Gorontalo", pulau: "Sulawesi", mobilPenumpang: 44716, bus: 390, truk: 33928, sepedaMotor: 522293, total: 601327 },
    { provinsi: "Sulawesi Barat", pulau: "Sulawesi", mobilPenumpang: 30776, bus: 103, truk: 20050, sepedaMotor: 446477, total: 497406 },
    { provinsi: "Maluku", pulau: "Maluku & Papua", mobilPenumpang: 33022, bus: 530, truk: 17328, sepedaMotor: 395008, total: 445888 },
    { provinsi: "Maluku Utara", pulau: "Maluku & Papua", mobilPenumpang: 26931, bus: 194, truk: 16931, sepedaMotor: 370868, total: 414924 },
    { provinsi: "Papua Barat", pulau: "Maluku & Papua", mobilPenumpang: 16392, bus: 187, truk: 10302, sepedaMotor: 176279, total: 203160 },
    { provinsi: "Papua Barat Daya", pulau: "Maluku & Papua", mobilPenumpang: 25293, bus: 301, truk: 11179, sepedaMotor: 199916, total: 236689 },
    { provinsi: "Papua", pulau: "Maluku & Papua", mobilPenumpang: 66130, bus: 957, truk: 25494, sepedaMotor: 420812, total: 513393 },
    { provinsi: "Papua Selatan", pulau: "Maluku & Papua", mobilPenumpang: 15580, bus: 182, truk: 11891, sepedaMotor: 164074, total: 191727 },
    { provinsi: "Papua Tengah", pulau: "Maluku & Papua", mobilPenumpang: 26021, bus: 533, truk: 14268, sepedaMotor: 242364, total: 283186 },
    { provinsi: "Papua Pegunungan", pulau: "Maluku & Papua", mobilPenumpang: 3906, bus: 172, truk: 6062, sepedaMotor: 34773, total: 44913 }
  ]
};
