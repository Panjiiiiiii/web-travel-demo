package com.tokoretail.menu;

import com.tokoretail.exception.ProductNotFoundException;
import com.tokoretail.model.Category;
import com.tokoretail.model.Product;
import com.tokoretail.service.ProductService;
import com.tokoretail.util.InputHelper;
import com.tokoretail.util.TablePrinter;

/**
 * Menu "Manajemen Produk": tampil, cari, tambah produk, dan tambah stok.
 */
public class ProductMenu {
    private final ProductService productService;
    private final InputHelper input;

    public ProductMenu(ProductService productService, InputHelper input) {
        this.productService = productService;
        this.input = input;
    }

    /** Menampilkan sub-menu sampai pengguna memilih 0 (Kembali). */
    public void show() {
        boolean running = true;
        while (running) {
            printMenu();
            int choice = input.readIntInRange("Pilih menu (0-5): ", 0, 5);
            switch (choice) {
                case 1 -> showAllProducts();
                case 2 -> searchByName();
                case 3 -> searchByCategory();
                case 4 -> addNewProduct();
                case 5 -> addStock();
                case 0 -> running = false;
                default -> System.out.println("Pilihan tidak dikenal.");
            }
        }
    }

    private void printMenu() {
        System.out.println();
        System.out.println("=== MANAJEMEN PRODUK ===");
        System.out.println("1. Tampilkan semua produk");
        System.out.println("2. Cari produk berdasarkan nama");
        System.out.println("3. Cari produk berdasarkan kategori");
        System.out.println("4. Tambah produk baru");
        System.out.println("5. Tambah stok produk");
        System.out.println("0. Kembali");
    }

    private void showAllProducts() {
        System.out.println("\n--- DAFTAR SEMUA PRODUK ---");
        TablePrinter.printProducts(productService.getAllProducts());
    }

    private void searchByName() {
        String keyword = input.readString("Masukkan kata kunci nama produk: ");
        System.out.println("\n--- HASIL PENCARIAN: \"" + keyword + "\" ---");
        TablePrinter.printProducts(productService.searchByName(keyword));
    }

    private void searchByCategory() {
        Category category = chooseCategory();
        System.out.println("\n--- PRODUK KATEGORI " + category.getDisplayName().toUpperCase() + " ---");
        TablePrinter.printProducts(productService.searchByCategory(category));
    }

    /** Menampilkan daftar kategori lalu meminta pengguna memilih salah satu. */
    private Category chooseCategory() {
        Category[] categories = Category.values();
        System.out.println("Daftar kategori:");
        for (int i = 0; i < categories.length; i++) {
            System.out.println("  " + (i + 1) + ". " + categories[i].getDisplayName());
        }
        int choice = input.readIntInRange("Pilih nomor kategori (1-" + categories.length + "): ",
                1, categories.length);
        return categories[choice - 1];
    }

    private void addNewProduct() {
        System.out.println("\n--- TAMBAH PRODUK BARU ---");
        String id = productService.generateNextId();
        System.out.println("ID produk otomatis: " + id);
        String name = input.readString("Masukkan nama produk: ");
        Category category = chooseCategory();
        double price = input.readPositiveDouble("Masukkan harga produk (Rp): ");
        int stock = input.readPositiveInt("Masukkan stok awal: ");
        try {
            Product product = new Product(id, name, category, price, stock);
            productService.addProduct(product);
            System.out.println("Produk berhasil ditambahkan: " + product);
        } catch (IllegalArgumentException e) {
            System.out.println("  [!] Gagal menambah produk: " + e.getMessage());
        }
    }

    private void addStock() {
        System.out.println("\n--- TAMBAH STOK PRODUK ---");
        String id = input.readString("Masukkan ID produk: ");
        try {
            Product product = productService.findById(id); // validasi ID sebelum minta jumlah
            System.out.println("Produk: " + product.getName() + " (stok saat ini: " + product.getStock() + ")");
            int qty = input.readPositiveInt("Masukkan jumlah stok tambahan: ");
            productService.updateStock(id, qty);
            System.out.println("Stok berhasil ditambah. Stok baru " + product.getName() + ": " + product.getStock());
        } catch (ProductNotFoundException e) {
            System.out.println("  [!] " + e.getMessage());
        }
    }
}
