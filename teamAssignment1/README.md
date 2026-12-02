# Sistem Manajemen Toko Retail (TR)

Aplikasi konsol berbasis Java untuk **Toko Retail (TR)** di Bandung, yang menjual makanan, minuman, alat kebersihan, dan elektronik. Selama ini TR mencatat semuanya secara manual. Aplikasi ini membantu kasir memproses transaksi, mengelola produk, memantau stok, dan membuat laporan penjualan harian.

Semua kode ditulis dari awal tanpa template dan tanpa library eksternal (Java standar saja).

---

## 1. Daftar Fitur

| No | Fitur | Keterangan |
|----|-------|------------|
| 1 | Tampilkan semua produk | Tabel rapi (printf) berisi ID, nama, kategori, harga, stok, dan jumlah terjual. Produk dengan stok menipis ditandai `*` |
| 2 | Cari produk berdasarkan nama | Tidak membedakan huruf besar/kecil, pola "mengandung" (misalnya `susu` cocok dengan `Susu UHT 1 L`) |
| 3 | Cari produk berdasarkan kategori | Pilih salah satu dari 4 kategori |
| 4 | Tambah produk baru | ID dibuat otomatis (P019, P020, ...), harga dan stok divalidasi (> 0) |
| 5 | Tambah stok produk | Restock manual berdasarkan ID |
| 6 | Transaksi penjualan | Keranjang multi-item, validasi ID dan stok (termasuk jumlah yang sudah ada di keranjang), diskon otomatis, bisa dibatalkan sebelum bayar |
| 7 | Pembayaran Tunai / Transfer | Diproses lewat interface `Payment`. Tunai menghitung kembalian, transfer mencatat bank dan nomor referensi |
| 8 | Cetak struk | Header toko, nomor transaksi, tanggal, daftar item, subtotal, diskon, total, info pembayaran, dan ucapan terima kasih |
| 9 | Ringkasan penjualan hari ini | Total pendapatan, jumlah transaksi, jumlah item terjual, dan rincian per metode pembayaran |
| 10 | Produk stok menipis | Produk dengan stok < 10 unit |
| 11 | 3 produk terlaris | Diurutkan dengan *selection sort* manual |
| 12 | Riwayat semua transaksi | Daftar seluruh transaksi yang tersimpan |

---

## 2. Desain Program

### 2.1 Struktur Folder

```
teamAssignment1/
├── README.md
├── TEST_CASES.md
├── run.sh                      # compile + run (Linux/macOS/Git Bash)
├── run.bat                     # compile + run (Windows)
├── screenshots/                # tempat screenshot (diisi manual)
├── sample-output/              # bukti output nyata hasil pengujian
├── tests/
│   ├── run-tests.sh            # menjalankan semua test case otomatis
│   └── inputs/                 # file input simulasi per test case
└── src/com/tokoretail/
    ├── Main.java
    ├── model/       Category, Product, TransactionItem, Transaction, DailySummary
    ├── payment/     Payment (interface), CashPayment, TransferPayment
    ├── service/     ProductService, TransactionService, ReportService
    ├── exception/   ProductNotFoundException, InsufficientStockException, InvalidPaymentException
    ├── util/        InputHelper, CurrencyFormatter, ReceiptPrinter, TablePrinter
    └── menu/        ProductMenu, TransactionMenu, ReportMenu
```

Package `menu` ditambahkan supaya `Main` tidak menumpuk semua logika tampilan. `Main` hanya berisi loop menu utama dan data awal (seed), sedangkan setiap sub-menu punya kelasnya sendiri.

### 2.2 Diagram Kelas

```mermaid
classDiagram
    direction LR

    class Main {
        +main(String[] args)$
        -runMainMenu(ProductService, InputHelper)$
        -seedProducts(ProductService)$
    }

    class Category {
        <<enumeration>>
        MAKANAN
        MINUMAN
        ALAT_KEBERSIHAN
        ELEKTRONIK
        -String displayName
    }

    class Product {
        -String id
        -String name
        -Category category
        -double price
        -int stock
        -int soldCount
        +reduceStock(int qty)
        +addSoldCount(int qty)
        +isLowStock() boolean
    }

    class TransactionItem {
        -Product product
        -int quantity
        -double unitPrice
        +getSubtotal() double
    }

    class Transaction {
        -String id
        -LocalDateTime dateTime
        -ArrayList~TransactionItem~ items
        -double subtotal
        -double discount
        -double total
        -Payment payment
        +addItem(Product, int)
        +calculateSubtotal() double
    }

    class DailySummary {
        -LocalDate date
        -double totalRevenue
        -int transactionCount
        -int itemsSold
    }

    class Payment {
        <<interface>>
        +getMethodName() String
        +process(double amountDue)
        +getPaymentDetail() String
    }
    class CashPayment {
        -double amountPaid
        -double change
    }
    class TransferPayment {
        -String bankName
        -String referenceNumber
    }

    class ProductService {
        -ArrayList~Product~ products
        +findById(String) Product
        +searchByName(String)
        +searchByCategory(Category)
        +updateStock(String, int)
        +reduceStock(String, int)
    }
    class TransactionService {
        -ArrayList~Transaction~ transactions
        -int nextNumber
        +calculateDiscount(double) double
        +createTransaction(Transaction, Payment) Transaction
    }
    class ReportService {
        +getDailySummary(LocalDate) DailySummary
        +getLowStockProducts()
        +getTopSellingProducts(int n)
    }

    Product --> Category
    TransactionItem --> Product
    Transaction "1" *-- "many" TransactionItem
    Transaction --> Payment
    Payment <|.. CashPayment
    Payment <|.. TransferPayment
    ProductService o-- Product
    TransactionService o-- Transaction
    TransactionService --> ProductService
    ReportService --> ProductService
    ReportService --> TransactionService
    ReportService ..> DailySummary
    Main ..> ProductService
    Main ..> TransactionService
    Main ..> ReportService
```

Versi teks singkat (jika mermaid tidak dirender):

```
Main ──► ProductMenu ──► ProductService ──► ArrayList<Product> ──► Category
     ├─► TransactionMenu ─► TransactionService ──► ArrayList<Transaction>
     │                                             └► Transaction ◆── TransactionItem ──► Product
     │                                                     └──► Payment (interface)
     │                                                              ├─ CashPayment
     │                                                              └─ TransferPayment
     └─► ReportMenu ──► ReportService ──► DailySummary
```

### 2.3 Tabel Kelas, Field, dan Tipe Data

#### Package `model`

**`Category` (enum)**: kategori produk.

| Field / Konstanta | Tipe Data | Penjelasan |
|---|---|---|
| `MAKANAN`, `MINUMAN`, `ALAT_KEBERSIHAN`, `ELEKTRONIK` | `Category` | Empat nilai kategori produk yang dijual TR |
| `displayName` | `String` | Nama yang ramah dibaca untuk ditampilkan di layar, misalnya "Alat Kebersihan" |

**`Product`**: data satu produk.

| Field | Tipe Data | Penjelasan |
|---|---|---|
| `LOW_STOCK_THRESHOLD` | `static final int` | Batas stok menipis (10). Stok di bawah nilai ini dianggap menipis |
| `id` | `String` | Kode unik produk, format `P001` |
| `name` | `String` | Nama produk |
| `category` | `Category` | Kategori produk |
| `price` | `double` | Harga jual per unit (Rupiah) |
| `stock` | `int` | Jumlah stok yang tersedia saat ini |
| `soldCount` | `int` | Akumulasi jumlah unit yang sudah terjual, dipakai untuk laporan terlaris |

**`TransactionItem`**: satu baris item di keranjang atau transaksi.

| Field | Tipe Data | Penjelasan |
|---|---|---|
| `product` | `Product` | Produk yang dibeli |
| `quantity` | `int` | Jumlah unit yang dibeli |
| `unitPrice` | `double` | *Snapshot* harga saat transaksi. Jika harga produk berubah nanti, transaksi lama tidak ikut berubah |

**`Transaction`**: satu transaksi penjualan, sekaligus berfungsi sebagai keranjang sebelum dibayar.

| Field | Tipe Data | Penjelasan |
|---|---|---|
| `DATE_FORMAT` | `static final DateTimeFormatter` | Format tanggal tampilan `dd-MM-yyyy HH:mm:ss` |
| `id` | `String` | Nomor transaksi, format `TRX-0001` |
| `dateTime` | `LocalDateTime` | Waktu transaksi berhasil dibayar |
| `items` | `ArrayList<TransactionItem>` | Daftar item yang dibeli |
| `subtotal` | `double` | Jumlah seluruh subtotal item sebelum diskon |
| `discount` | `double` | Nominal diskon yang didapat |
| `total` | `double` | Jumlah yang harus dibayar (subtotal − diskon) |
| `payment` | `Payment` | Objek pembayaran yang dipakai (tunai atau transfer) |

**`DailySummary`**: hasil ringkasan penjualan harian.

| Field | Tipe Data | Penjelasan |
|---|---|---|
| `date` | `LocalDate` | Tanggal yang dirangkum |
| `totalRevenue` | `double` | Total pendapatan pada tanggal tersebut |
| `transactionCount` | `int` | Jumlah transaksi |
| `itemsSold` | `int` | Jumlah unit barang terjual |
| `methodNames` | `ArrayList<String>` | Nama metode pembayaran yang muncul (Tunai, Transfer) |
| `methodCounts` | `ArrayList<Integer>` | Jumlah transaksi per metode (indeks sejajar dengan `methodNames`) |
| `methodTotals` | `ArrayList<Double>` | Total nominal per metode (indeks sejajar dengan `methodNames`) |

#### Package `payment`

**`Payment` (interface)**: tidak punya field, hanya kontrak metode: `getMethodName()`, `process(double amountDue)`, dan `getPaymentDetail()`.

**`CashPayment`**: pembayaran tunai.

| Field | Tipe Data | Penjelasan |
|---|---|---|
| `amountPaid` | `double` | Uang yang diberikan pelanggan |
| `change` | `double` | Kembalian, dihitung saat `process()` berhasil |

**`TransferPayment`**: pembayaran transfer bank.

| Field | Tipe Data | Penjelasan |
|---|---|---|
| `bankName` | `String` | Nama bank pengirim, misalnya BCA atau Mandiri |
| `referenceNumber` | `String` | Nomor referensi transfer. Wajib diisi, tidak boleh kosong |

#### Package `service`

**`ProductService`**: pengelolaan produk.

| Field | Tipe Data | Penjelasan |
|---|---|---|
| `ID_PREFIX` | `static final String` | Awalan ID produk otomatis (`"P"`) |
| `products` | `ArrayList<Product>` | Seluruh data produk di memori |

**`TransactionService`**: proses transaksi dan diskon.

| Field | Tipe Data | Penjelasan |
|---|---|---|
| `DISCOUNT_HIGH_THRESHOLD` | `static final double` | Batas subtotal untuk diskon 10% (500.000) |
| `DISCOUNT_HIGH_RATE` | `static final double` | Persentase diskon 10% (0.10) |
| `DISCOUNT_LOW_THRESHOLD` | `static final double` | Batas subtotal untuk diskon 5% (200.000) |
| `DISCOUNT_LOW_RATE` | `static final double` | Persentase diskon 5% (0.05) |
| `ID_FORMAT` | `static final String` | Pola nomor transaksi `TRX-%04d` |
| `transactions` | `ArrayList<Transaction>` | Riwayat semua transaksi yang berhasil |
| `productService` | `ProductService` | Dipakai untuk mencari produk dan mengubah stok |
| `nextNumber` | `int` | Nomor urut transaksi berikutnya. Hanya naik saat transaksi berhasil disimpan |

**`ReportService`**: laporan dan analitik.

| Field | Tipe Data | Penjelasan |
|---|---|---|
| `DEFAULT_TOP_N` | `static final int` | Jumlah default produk terlaris (3) |
| `productService` | `ProductService` | Sumber data produk |
| `transactionService` | `TransactionService` | Sumber data transaksi |

#### Package `exception`

| Kelas | Induk | Field | Penjelasan |
|---|---|---|---|
| `ProductNotFoundException` | `Exception` | `serialVersionUID : long` | Dilempar jika ID produk tidak ditemukan |
| `InsufficientStockException` | `Exception` | `serialVersionUID : long` | Dilempar jika jumlah yang diminta melebihi stok |
| `InvalidPaymentException` | `Exception` | `serialVersionUID : long` | Dilempar jika uang tunai kurang atau data transfer kosong |

#### Package `util`

| Kelas | Field | Tipe Data | Penjelasan |
|---|---|---|---|
| `InputHelper` | `scanner` | `Scanner` | Satu-satunya Scanner yang dipakai aplikasi |
| | `echoInput` | `boolean` | Jika `true` (`-Dtokoretail.echo=true`), input dicetak ulang. Dipakai saat pengujian dengan pipe |
| `CurrencyFormatter` | `PREFIX` | `static final String` | Awalan `"Rp "` |
| `ReceiptPrinter` | `WIDTH` | `static final int` | Lebar struk (48 karakter) |
| | `DOUBLE_LINE`, `SINGLE_LINE` | `static final String` | Garis pemisah struk |
| `TablePrinter` | `PRODUCT_LINE`, `CART_LINE` | `static final String` | Garis pemisah tabel produk dan keranjang |

#### Package `menu` dan kelas `Main`

| Kelas | Field | Tipe Data | Penjelasan |
|---|---|---|---|
| `ProductMenu` | `productService` | `ProductService` | Layanan produk yang dipanggil oleh menu |
| | `input` | `InputHelper` | Pembaca input |
| `TransactionMenu` | `STOP_ZERO`, `STOP_WORD` | `static final String` | Kata untuk mengakhiri input item: `"0"` / `"selesai"` |
| | `transactionService` | `TransactionService` | Layanan transaksi |
| | `input` | `InputHelper` | Pembaca input |
| `ReportMenu` | `reportService` | `ReportService` | Layanan laporan |
| | `transactionService` | `TransactionService` | Untuk riwayat transaksi |
| | `input` | `InputHelper` | Pembaca input |
| `Main` | (tidak ada field) | | Membuat objek-objek service, mengisi data awal, menjalankan menu utama, dan menutup Scanner di `finally` |

---

## 3. Interface `Payment` dan Custom Exception

### 3.1 Interface `Payment`

```java
public interface Payment {
    String getMethodName();
    void process(double amountDue) throws InvalidPaymentException;
    String getPaymentDetail();
}
```

`TransactionService.createTransaction(cart, payment)` hanya mengenal tipe `Payment`. Ia memanggil `payment.process(total)` tanpa perlu tahu apakah objeknya `CashPayment` atau `TransferPayment`. Inilah contoh **polimorfisme**: perilaku `process()` berbeda di setiap kelas.

- `CashPayment.process()`: jika `amountPaid < amountDue`, lempar `InvalidPaymentException`. Jika cukup, hitung `change`.
- `TransferPayment.process()`: jika nama bank atau nomor referensi kosong, lempar `InvalidPaymentException`.

Menambah metode baru (misalnya QRIS) cukup dengan membuat kelas baru yang `implements Payment`, tanpa mengubah `TransactionService`.

**Urutan aman di `createTransaction`:** validasi stok → hitung harga → `payment.process()` → *baru* kurangi stok dan tambah `soldCount` → simpan transaksi. Jika pembayaran gagal, eksepsi dilempar sebelum stok disentuh, sehingga stok tetap utuh.

### 3.2 Custom Exception

Ketiganya *checked exception* (`extends Exception`), jadi compiler memaksa pemanggil untuk menangani dengan `try-catch` atau mendeklarasikan `throws`.

| Exception | Dilempar oleh | Ditangkap di | Contoh pesan |
|---|---|---|---|
| `ProductNotFoundException` | `ProductService.findById()` | `TransactionMenu.addItem()`, `ProductMenu.addStock()` | `Produk dengan ID 'P999' tidak ditemukan.` |
| `InsufficientStockException` | `ProductService.validateStock()` | `TransactionMenu.addItem()` | `Stok Susu UHT 1 L tidak cukup. Diminta: 6, tersedia: 5.` |
| `InvalidPaymentException` | `CashPayment.process()`, `TransferPayment.process()` | `TransactionMenu.processPayment()` | `Uang tunai kurang Rp 15.000. Total tagihan Rp 35.000.` |

Eksepsi bawaan Java yang juga ditangani:

- `InputMismatchException` di `InputHelper` (semua input angka). Buffer dibersihkan dengan `scanner.nextLine()` lalu input diminta ulang.
- `IllegalArgumentException` untuk jumlah/harga/stok yang nol atau negatif.
- `NoSuchElementException` di `Main` jika input habis (misalnya saat input dari file). Scanner tetap ditutup di blok `finally`.

---

## 4. Pemetaan Topik Kuliah ke Kode

| Topik | Di mana terlihat di kode |
|---|---|
| **I/O & Variabel** | `InputHelper` (Scanner: `nextInt`, `nextDouble`, `nextLine`), `System.out.printf` di `TablePrinter` dan `ReceiptPrinter`, prompt yang jelas seperti `"Masukkan ID produk: "`, konstanta `UPPER_SNAKE_CASE` (`DISCOUNT_HIGH_RATE`, `LOW_STOCK_THRESHOLD`), tipe data `int`, `double`, `String`, `boolean`, `LocalDateTime` |
| **Kelas & Objek** | Kelas model dengan field `private`, konstruktor, getter/setter, dan `toString()` (`Product`, `Transaction`, dll.). Enum `Category` dengan field. Interface `Payment` + 2 implementasi (polimorfisme). Komposisi: `Transaction` berisi `TransactionItem` |
| **Seleksi & Perulangan** | `switch` di menu (`Main`, `ProductMenu`, `ReportMenu`), `if-else if-else` bertingkat di `calculateDiscount()`, `while(true)` untuk main loop dan loop keranjang, `for-each` untuk pencarian, `for` dengan indeks di `calculateSubtotal()` dan `selectionSortBySoldDesc()` |
| **Array & Koleksi** | `ArrayList<Product>`, `ArrayList<Transaction>`, `ArrayList<TransactionItem>` dengan `.add()`, `.get()`, `.set()`, `.size()`, `.isEmpty()`, `.indexOf()`. Array `Category.values()` di `ProductMenu.chooseCategory()`. Tiga ArrayList paralel di `DailySummary`. *Selection sort* manual pada salinan list di `ReportService` |
| **Eksepsi** | 3 custom exception, `throws` di signature metode, `try-catch` dengan *multi-catch* (`ProductNotFoundException | InsufficientStockException`), `try-catch-finally` di `Main` untuk menutup Scanner, `InputMismatchException` di `InputHelper` |

Sesuai batasan tugas, **tidak ada Stream API maupun lambda** di seluruh kode. Semua pencarian, penjumlahan, dan pengurutan memakai perulangan biasa.

---

## 5. Asumsi

1. **Aturan diskon** (dihitung dari subtotal, nilai disimpan sebagai konstanta di `TransactionService`):

   | Subtotal | Diskon |
   |---|---|
   | ≥ Rp 500.000 | 10% |
   | ≥ Rp 200.000 (dan < Rp 500.000) | 5% |
   | < Rp 200.000 | 0% |

   Batas bersifat inklusif: subtotal tepat Rp 200.000 mendapat 5%.
2. **Batas stok menipis = 10**: produk dengan stok **< 10** unit dianggap menipis (konstanta `Product.LOW_STOCK_THRESHOLD`).
3. **Data hanya di memori**: semua produk dan transaksi hilang saat aplikasi ditutup. Setiap kali aplikasi dijalankan, data awal (18 produk) dimuat ulang.
4. **Data awal**: 18 produk dari 4 kategori. 6 produk sengaja stoknya < 10 (P003, P005, P009, P013, P016, P017).
5. ID produk dan input "selesai" tidak membedakan huruf besar/kecil (`p002` = `P002`).
6. Produk yang sama yang dimasukkan dua kali ke keranjang digabung menjadi satu baris. Validasi stok menghitung total jumlah di keranjang.
7. Nomor transaksi (`TRX-0001`, ...) hanya bertambah jika transaksi berhasil dibayar. Transaksi yang dibatalkan tidak memakan nomor.
8. Jika pembayaran gagal, kasir bisa mengulang pembayaran (boleh ganti metode) atau membatalkan transaksi. Stok tidak berubah sampai pembayaran sukses.
9. "Ringkasan hari ini" memakai tanggal komputer saat aplikasi berjalan (`LocalDate.now()`).
10. Produk terlaris hanya menampilkan produk yang sudah terjual (`soldCount > 0`).

---

## 6. Cara Compile & Run

Syarat: **JDK 17 atau lebih baru** (`java -version` dan `javac -version`). Jalankan perintah dari folder `teamAssignment1` (folder yang berisi `src`).

### Linux / macOS / Git Bash

```bash
javac -d out $(find src -name "*.java")
java -cp out com.tokoretail.Main
```

Atau cukup:

```bash
./run.sh
```

### Windows (Command Prompt)

```bat
cd "D:\VS Project\JavaApplication26\src\teamAssignment1"
javac -encoding UTF-8 -d out -sourcepath src src\com\tokoretail\Main.java
java -cp out com.tokoretail.Main
```

`-sourcepath src` membuat javac otomatis ikut meng-compile semua kelas yang dipakai `Main` (22 kelas). Karena memakai path relatif, cara ini aman walaupun path folder mengandung spasi seperti `VS Project`.

Atau klik dua kali / jalankan:

```bat
run.bat
```

### Windows (PowerShell)

```powershell
javac -encoding UTF-8 -d out (Get-ChildItem -Recurse -Filter *.java src).FullName
java -cp out com.tokoretail.Main
```

### Menjalankan semua test case otomatis (Linux/macOS/Git Bash)

```bash
./tests/run-tests.sh
```

Script ini meng-compile ulang, lalu menjalankan aplikasi sekali untuk setiap file di `tests/inputs/` (input dialirkan dengan pipe `<`), dan menyimpan hasilnya ke `sample-output/`. Opsi `-Dtokoretail.echo=true` membuat setiap input ikut tercetak supaya hasilnya mudah dibaca.

### Catatan untuk NetBeans / VS Code

Folder ini berada di `D:\VS Project\JavaApplication26\src\teamAssignment1`. Kode memakai package `com.tokoretail` dengan folder sumber `teamAssignment1/src`. Cara termudah adalah menjalankan `run.bat` dari folder `teamAssignment1`. Jika ingin menjalankan dari IDE, jadikan `teamAssignment1/src` sebagai *source root* (VS Code: buka folder `teamAssignment1`, ekstensi Java akan mendeteksi `src` secara otomatis).

---

## 7. Screenshot

> Gambar di bawah ini masih placeholder. Simpan screenshot ke folder `screenshots/` dengan nama file yang sama.

### Menu Utama
![Menu utama](screenshots/menu-utama.png)

### Daftar Semua Produk
![Daftar produk](screenshots/daftar-produk.png)

### Cari Produk Berdasarkan Kategori
![Cari kategori](screenshots/cari-kategori.png)

### Transaksi dan Keranjang
![Keranjang belanja](screenshots/keranjang.png)

### Struk Pembayaran Tunai
![Struk tunai](screenshots/struk-tunai.png)

### Struk Pembayaran Transfer
![Struk transfer](screenshots/struk-transfer.png)

### Penanganan Error (stok kurang / uang kurang)
![Error handling](screenshots/error-handling.png)

### Laporan Harian
![Laporan harian](screenshots/laporan-harian.png)

### Produk Stok Menipis dan Terlaris
![Stok menipis](screenshots/stok-menipis.png)
![Produk terlaris](screenshots/top-terlaris.png)

---

## 8. Pengujian

Daftar test case lengkap beserta hasilnya ada di [TEST_CASES.md](TEST_CASES.md). Bukti output nyata ada di folder [`sample-output/`](sample-output/).
