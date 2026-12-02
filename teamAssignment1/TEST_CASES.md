# Test Case: Sistem Manajemen Toko Retail (TR)

Setiap test case dijalankan sungguhan: aplikasi diberi input simulasi dari file teks (pipe), dan output nyatanya disimpan di `sample-output/`.

- File input: `tests/inputs/<nama>.txt` (satu baris = satu input yang diketik kasir)
- Output nyata: `sample-output/<nama>.txt`
- Cara menjalankan ulang (Linux/macOS/Git Bash):

```bash
./tests/run-tests.sh
```

```bash
./tests/check-results.sh
```

`check-results.sh` memeriksa apakah setiap teks pada kolom *Expected Output* benar-benar muncul di output nyata, lalu mencetak PASS/FAIL.

**Hasil terakhir:** 21 PASS, 0 FAIL (Java 21, dikompilasi juga dengan `--release 17` tanpa error/warning).

Kondisi awal setiap test: aplikasi baru dijalankan dengan 18 produk seed, tanpa transaksi.

| No | Skenario | Input (berurutan) | Expected Output | Status |
|----|----------|-------------------|-----------------|--------|
| 1 | **Input huruf di menu** (InputMismatchException) | Menu utama: `abc` → `9` → `3`; menu laporan: `x` → `0`; `0` | `[!] Input harus berupa angka bulat. Silakan coba lagi.`, lalu `[!] Pilihan harus di antara 0 sampai 3.` Program tidak crash dan meminta input ulang | ✅ PASS |
| 2 | Tampilkan semua produk | `1` → `1` → `0` → `0` | Tabel 18 produk rapi, produk stok < 10 diberi tanda `*`, `Jumlah produk: 18` | ✅ PASS |
| 3 | Cari produk berdasarkan nama (case-insensitive) | `1` → `2` → `SUSU`; `2` → `xyz`; `0` → `0` | `SUSU` menemukan `P009 Susu UHT 1 L` (1 produk). `xyz` menampilkan `(Tidak ada produk yang cocok.)` | ✅ PASS |
| 4 | **Cari kategori** | `1` → `3` → `4`; `3` → `7` → `2`; `0` → `0` | Kategori Elektronik menampilkan 4 produk (P015–P018). Pilihan `7` ditolak: `Pilihan harus di antara 1 sampai 4`, lalu kategori Minuman tampil | ✅ PASS |
| 5 | Tambah produk baru + validasi harga/stok negatif/nol | `1` → `4` → `Kecap Manis 600 ml` → kategori `1` → harga `-5000`, `0`, `21000` → stok `abc`, `-3`, `15`; cek kategori `3` → `1` | ID otomatis `P019`. Harga `-5000`/`0` dan stok `-3` ditolak (`Nilai harus lebih dari 0`), `abc` ditolak. Produk masuk ke tabel kategori Makanan | ✅ PASS |
| 6 | Tambah stok + ID tidak ada | `1` → `5` → `P009` → `20`; `5` → `P999`; `1` | Stok Susu UHT naik 5 → 25 dan tanda `*` hilang. `P999` menampilkan `Produk dengan ID 'P999' tidak ditemukan.` | ✅ PASS |
| 7 | **ID produk tidak ada** saat transaksi (ProductNotFoundException) | `2` → `P999` → `ABC` → `0`; `0` | `Produk dengan ID 'P999' tidak ditemukan.` dan `... 'ABC' ...` (jumlah tidak ditanyakan). Keranjang kosong sehingga transaksi dibatalkan | ✅ PASS |
| 8 | **Stok kurang** (InsufficientStockException), termasuk jumlah yang sudah di keranjang | `2` → `P009` `3` → `P009` `3` → `P013` `10` → `0` → `n`; `0` | Penambahan kedua P009 ditolak: `Stok Susu UHT 1 L tidak cukup. Diminta: 6, tersedia: 5.` P013: `Diminta: 10, tersedia: 3.` | ✅ PASS |
| 9 | Jumlah huruf / nol / negatif | `2` → `P002` → `abc` → `0`; `P002` → `-2`; `selesai`; `0` | `abc`: `Input harus berupa angka bulat`. `0` dan `-2`: `Jumlah harus lebih dari 0.` | ✅ PASS |
| 10 | **Uang tunai kurang** (InvalidPaymentException) lalu ulang bayar | `2` → `P002` `10` → `0` → `y` → `1` → `20000` → `y` → `1` → `50000`; `0` | `Pembayaran gagal: Uang tunai kurang Rp 15.000. Total tagihan Rp 35.000.` Setelah diulang: struk TRX-0001, `Kembalian : Rp 15.000` | ✅ PASS |
| 11 | Referensi transfer kosong (InvalidPaymentException) | `2` → `P018` `1` → `0` → `y` → `2` → `BCA` → *(kosong)* → `y` → `2` → `BCA` → `TRF20261202001`; `0` | `Nomor referensi transfer tidak boleh kosong.` Setelah diulang: struk dengan `Metode Bayar: Transfer`, `Bank : BCA`, `No. Ref : TRF20261202001` | ✅ PASS |
| 12 | **Tanpa diskon** (subtotal < Rp 200.000) + ID huruf kecil | `2` → `P002` `10` → `p007` `5` → `selesai` → `y` → `1` → `100000`; `0` | Subtotal Rp 65.000, Diskon Rp 0, Total Rp 65.000, Kembalian Rp 35.000. `p007` dikenali sebagai P007 | ✅ PASS |
| 13 | **Diskon 5%** (Rp 200.000 ≤ subtotal < Rp 500.000) | `2` → `P018` `1` → `0` → `y` → `1` → `250000`; `0` | Subtotal Rp 225.000, Diskon -Rp 11.250, Total Rp 213.750, Kembalian Rp 36.250 | ✅ PASS |
| 14 | **Diskon 10%** (subtotal ≥ Rp 500.000) | `2` → `P017` `1` → `P018` `1` → `0` → `y` → `1` → `600000`; `0` | Subtotal Rp 575.000, Diskon -Rp 57.500, Total Rp 517.500, Kembalian Rp 82.500 | ✅ PASS |
| 15 | Batas diskon tepat Rp 200.000 + uang pas | `2` → `P006` `50` → `0` → `y` → `1` → `190000`; `0` | Subtotal Rp 200.000, mendapat diskon 5% (-Rp 10.000), Total Rp 190.000, Kembalian Rp 0 | ✅ PASS |
| 16 | **Transaksi dibatalkan** sebelum bayar | `2` → `P001` `2` → `0` → `n`; `1` → `2` → `Beras`; `0` → `0` | `Transaksi dibatalkan. Stok produk tidak berubah.` Beras Premium tetap stok 40, terjual 0 | ✅ PASS |
| 17 | **Produk stok menipis** | `3` → `2` → `0`; transaksi `P014` x6 tunai `300000`; `3` → `2` | Awal: 6 produk (P003, P005, P009, P013, P016, P017). Setelah Sapu Ijuk terjual 6 (stok 15 → 9), daftar menjadi 7 produk | ✅ PASS |
| 18 | **3 produk terlaris** (selection sort) | `3` → `3` → `0`; trx1: `P002` x10, `P007` x5; trx2: `P006` x20, `P002` x5; `3` → `3` | Sebelum transaksi: `(Belum ada produk yang terjual.)`. Sesudah: 1. Air Mineral 20 unit, 2. Mi Instan Goreng 15 unit, 3. Teh Botol 5 unit | ✅ PASS |
| 19 | **Laporan harian** | `3` → `1` → `0`; trx tunai `P002` x10; trx transfer `P018` x1 (Mandiri, REF-001); trx tunai `P006` x5; `3` → `1` | Awal: `(Belum ada transaksi hari ini.)`. Akhir: 3 transaksi, 16 unit, pendapatan Rp 268.750; Tunai 2 transaksi Rp 55.000; Transfer 1 transaksi Rp 213.750 | ✅ PASS |
| 20 | Riwayat semua transaksi | `3` → `4` → `0`; trx tunai `P002` x1; trx transfer `P007` x2 (BRI, REF-777); `3` → `4` | Awal: `(Belum ada transaksi.)`. Akhir: baris TRX-0001 (Rp 3.500, Tunai) dan TRX-0002 (Rp 12.000, Transfer), `Total: 2 transaksi` | ✅ PASS |
| 21 | Input habis di tengah program (try-catch-finally) | `1` → `1` lalu input berakhir (EOF) | `Input berakhir. Aplikasi dihentikan.` lalu `Scanner ditutup. Sampai jumpa!` (blok `finally` tetap jalan) | ✅ PASS |

## Ringkasan Cakupan

| Kategori | Test Case |
|---|---|
| Jalur normal | 2, 3, 4, 5, 6, 12, 13, 14, 15, 17, 18, 19, 20 |
| Jalur error / validasi | 1, 4, 5, 6, 7, 8, 9, 10, 11, 16, 21 |
| InputMismatchException | 1, 5, 9 |
| ProductNotFoundException | 6, 7 |
| InsufficientStockException | 8 |
| InvalidPaymentException | 10, 11 |
| Aturan diskon (0%, 5%, 10%, batas) | 12, 13, 14, 15 |
| try-catch-finally (Scanner ditutup) | 1–21 (semua output diakhiri `Scanner ditutup`) |

> Catatan: tanggal dan jam pada struk serta riwayat di `sample-output/` mengikuti waktu saat pengujian dijalankan, sehingga akan berbeda jika dijalankan ulang.
