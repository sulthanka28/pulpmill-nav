# PulpMill Nav

Aplikasi navigasi area pabrik *pulp & paper* serta panduan Keselamatan dan Kesehatan Kerja (**K3**) yang dirancang untuk memudahkan pergerakan di dalam kawasan industri, informasi unit proses, dan jalur evakuasi darurat.
![Navigasi](UI.jpg)

## Ringkasan Layar Utama

1. **Navigasi**
![Navigasi](Navigation.jpg)
   - Menampilkan rute perjalanan (ditandai jalur ungu pada navigasi standar) lengkap dengan jarak total, estimasi waktu tempuh, dan instruksi arah belok/lurus.
   - Mendukung **GPS**, **kompas** (mengikuti arah hadap), **Mode langkah (sensor gerak)** dengan opsi skala langkah (`x1`, `x5`, `x10`, `x20`), serta kontrol tampilan peta (`3D`, zoom `+`/`-`, dan *recenter*).
2. **Detail Unit**
![Detailunit](Unitdetail.jpg)
   - Menyajikan informasi unit proses pabrik—seperti **Digester** (*memasak chip kayu dengan white liquor jadi pulp*)—beserta daftar **Bahaya** (permukaan/lelehan panas, uap bertekanan, bahan kimia korosif, gas beracun), **APD Wajib** (helm, kacamata, sarung tangan, sepatu safety, detektor gas), dan **Kontak Darurat**.
3. **Evakuasi & Darurat**
![evacuation](Evacuation.jpg)
   - Menampilkan notifikasi peringatan darurat (contoh: *Kebakaran · Paper Machine — EVAKUASI SEKARANG*) dan mengarahkan ke titik aman seperti **Gerbang 1** menggunakan rute hijau yang menghindari area bahaya, dilengkapi tombol **SOS** dan tab **Darurat** untuk peringatan bersirene.

## Fitur Utama

- **Peta 3D / 2D mengikuti arah hadap** dengan kontrol zoom dan fokus posisi.
- **Rute evakuasi menghindari zona bahaya** menuju titik keluar/aman.
- **Multi-mode pelacakan posisi:** GPS, kompas, dan mode langkah berbasis sensor gerak dengan pengaturan skala langkah.
- **SOS dan peringatan darurat bersirene** untuk respon cepat saat insiden.
- **Informasi K3 per unit:** ringkasan bahaya proses, APD wajib, dan kontak darurat.
- **Dukungan dua bahasa:** Indonesia (`ID`) dan Inggris (`EN`).

## Palet Warna Antarmuka

| Peran | Kode HEX |
| :--- | :--- |
| Latar | `#0B1820` |
| Panel | `#12252F` |
| Kartu | `#1B3340` |
| Aksen | `#FFD400` |
| Aman | `#22D06B` |
| Bahaya | `#FF3B30` |
| Posisi | `#3AA7FF` |
| Rute | `#B05CFF` |

