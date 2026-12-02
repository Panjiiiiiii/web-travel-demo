#!/usr/bin/env bash
# Memeriksa setiap file di sample-output: semua teks yang diharapkan harus muncul.
# Hasil: PASS/FAIL per test case. Jalankan setelah tests/run-tests.sh.
cd "$(dirname "$0")/.."
pass=0; fail=0
check() { # check <prefix-file> <teks-1> <teks-2> ...
    local file=$(ls sample-output/$1*.txt) ok=1 missing=""
    shift
    for expected in "$@"; do
        if ! grep -qF -- "$expected" "$file"; then ok=0; missing="$expected"; break; fi
    done
    if [ $ok -eq 1 ]; then echo "PASS  $(basename "$file")"; pass=$((pass+1));
    else echo "FAIL  $(basename "$file")  (tidak ditemukan: $missing)"; fail=$((fail+1)); fi
}
check tc01 "Input harus berupa angka bulat" "Pilihan harus di antara 0 sampai 3" "Scanner ditutup"
check tc02 "Jumlah produk: 18" "| P018  | Kipas Angin Meja"
check tc03 "| P009  | Susu UHT 1 L" "Jumlah produk: 1 " "(Tidak ada produk yang cocok.)"
check tc04 "PRODUK KATEGORI ELEKTRONIK" "Jumlah produk: 4 " "Pilihan harus di antara 1 sampai 4" "PRODUK KATEGORI MINUMAN"
check tc05 "ID produk otomatis: P019" "Nilai harus lebih dari 0" "Input harus berupa angka bulat" "Produk berhasil ditambahkan: P019 - Kecap Manis 600 ml" "| P019  | Kecap Manis 600 ml"
check tc06 "Stok baru Susu UHT 1 L: 25" "Produk dengan ID 'P999' tidak ditemukan." "|   25  |"
check tc07 "Produk dengan ID 'P999' tidak ditemukan." "Produk dengan ID 'ABC' tidak ditemukan." "Keranjang kosong. Transaksi dibatalkan."
check tc08 "Stok Susu UHT 1 L tidak cukup. Diminta: 6, tersedia: 5." "Stok Pembersih Lantai 1 L tidak cukup. Diminta: 10, tersedia: 3." "Transaksi dibatalkan. Stok produk tidak berubah."
check tc09 "Input harus berupa angka bulat" "Jumlah harus lebih dari 0." "Keranjang kosong. Transaksi dibatalkan."
check tc10 "Uang tunai kurang Rp 15.000. Total tagihan Rp 35.000." "Pembayaran berhasil! Transaksi TRX-0001" "Kembalian   : Rp 15.000"
check tc11 "Nomor referensi transfer tidak boleh kosong." "No. Ref     : TRF20261202001" "Metode Bayar: Transfer"
check tc12 "Teh Botol 450 ml x5 ditambahkan" "Subtotal                               Rp 65.000" "Diskon                                      Rp 0" "Kembalian   : Rp 35.000"
check tc13 "Diskon                                -Rp 11.250" "TOTAL                                 Rp 213.750" "Kembalian   : Rp 36.250"
check tc14 "Subtotal                              Rp 575.000" "Diskon                                -Rp 57.500" "TOTAL                                 Rp 517.500" "Kembalian   : Rp 82.500"
check tc15 "Diskon                                -Rp 10.000" "TOTAL                                 Rp 190.000" "Kembalian   : Rp 0"
check tc16 "Transaksi dibatalkan. Stok produk tidak berubah." "| P001  | Beras Premium 5 kg         | Makanan         |     Rp 75.000 |   40  |       0 |"
check tc17 "Jumlah produk: 6 " "| P014  | Sapu Ijuk                  | Alat Kebersihan |     Rp 35.000 |    9* |       6 |" "Jumlah produk: 7 "
check tc18 "(Belum ada produk yang terjual.)" "1. Air Mineral 600 ml         terjual 20 unit" "2. Mi Instan Goreng           terjual 15 unit" "3. Teh Botol 450 ml           terjual 5 unit"
check tc19 "(Belum ada transaksi hari ini.)" "Jumlah transaksi        : 3" "Jumlah item terjual     : 16 unit" "Total pendapatan        : Rp 268.750" "Tunai     : 2 transaksi, Rp 55.000" "Transfer  : 1 transaksi, Rp 213.750"
check tc20 "(Belum ada transaksi.)" "TRX-0001 |" "Rp 3.500 | Tunai" "TRX-0002 |" "Rp 12.000 | Transfer" "Total: 2 transaksi"
check tc21 "Input berakhir. Aplikasi dihentikan." "Scanner ditutup. Sampai jumpa!"
echo "-----"
echo "Total: $pass PASS, $fail FAIL"
