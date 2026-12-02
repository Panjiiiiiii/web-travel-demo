package com.tokoretail;

import com.tokoretail.menu.ProductMenu;
import com.tokoretail.menu.ReportMenu;
import com.tokoretail.menu.TransactionMenu;
import com.tokoretail.model.Category;
import com.tokoretail.model.Product;
import com.tokoretail.service.ProductService;
import com.tokoretail.service.ReportService;
import com.tokoretail.service.TransactionService;
import com.tokoretail.util.InputHelper;

import java.util.NoSuchElementException;
import java.util.Scanner;

/**
 * Titik masuk aplikasi Sistem Manajemen Toko Retail (TR).
 * Menyiapkan service, mengisi data awal, lalu menjalankan menu utama.
 */
public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        try {
            ProductService productService = new ProductService();
            seedProducts(productService);
            runMainMenu(productService, new InputHelper(scanner));
        } catch (NoSuchElementException e) {
            // terjadi jika input habis (misalnya saat input dialirkan dari file)
            System.out.println("\nInput berakhir. Aplikasi dihentikan.");
        } finally {
            scanner.close(); // Scanner selalu ditutup, apa pun yang terjadi
            System.out.println("Scanner ditutup. Sampai jumpa!");
        }
    }

    /** Loop menu utama: berjalan terus sampai pengguna memilih 0. */
    private static void runMainMenu(ProductService productService, InputHelper input) {
        TransactionService transactionService = new TransactionService(productService);
        ReportService reportService = new ReportService(productService, transactionService);
        ProductMenu productMenu = new ProductMenu(productService, input);
        TransactionMenu transactionMenu = new TransactionMenu(transactionService, input);
        ReportMenu reportMenu = new ReportMenu(reportService, transactionService, input);

        while (true) {
            printMainMenu();
            int choice = input.readIntInRange("Pilih menu (0-3): ", 0, 3);
            switch (choice) {
                case 1:
                    productMenu.show();
                    break;
                case 2:
                    transactionMenu.show();
                    break;
                case 3:
                    reportMenu.show();
                    break;
                case 0:
                    System.out.println("Terima kasih telah menggunakan Sistem Toko Retail.");
                    return;
                default:
                    System.out.println("Pilihan tidak dikenal.");
            }
        }
    }

    private static void printMainMenu() {
        System.out.println();
        System.out.println("==========================================");
        System.out.println("   SISTEM MANAJEMEN TOKO RETAIL (TR)");
        System.out.println("              Bandung");
        System.out.println("==========================================");
        System.out.println("1. Manajemen Produk");
        System.out.println("2. Transaksi Penjualan Baru");
        System.out.println("3. Laporan & Analitik");
        System.out.println("0. Keluar");
    }

    /** Data awal: 18 produk dari 4 kategori; 6 produk sengaja stoknya < 10. */
    private static void seedProducts(ProductService service) {
        // Makanan
        service.addProduct(new Product("P001", "Beras Premium 5 kg", Category.MAKANAN, 75_000, 40));
        service.addProduct(new Product("P002", "Mi Instan Goreng", Category.MAKANAN, 3_500, 120));
        service.addProduct(new Product("P003", "Roti Tawar Gandum", Category.MAKANAN, 18_000, 8));
        service.addProduct(new Product("P004", "Gula Pasir 1 kg", Category.MAKANAN, 17_500, 50));
        service.addProduct(new Product("P005", "Minyak Goreng 2 L", Category.MAKANAN, 38_000, 6));
        // Minuman
        service.addProduct(new Product("P006", "Air Mineral 600 ml", Category.MINUMAN, 4_000, 200));
        service.addProduct(new Product("P007", "Teh Botol 450 ml", Category.MINUMAN, 6_000, 90));
        service.addProduct(new Product("P008", "Kopi Bubuk 200 g", Category.MINUMAN, 28_000, 35));
        service.addProduct(new Product("P009", "Susu UHT 1 L", Category.MINUMAN, 19_500, 5));
        service.addProduct(new Product("P010", "Jus Jeruk 1 L", Category.MINUMAN, 24_000, 22));
        // Alat kebersihan
        service.addProduct(new Product("P011", "Sabun Cuci Piring 800 ml", Category.ALAT_KEBERSIHAN, 15_000, 45));
        service.addProduct(new Product("P012", "Deterjen Bubuk 1 kg", Category.ALAT_KEBERSIHAN, 27_000, 30));
        service.addProduct(new Product("P013", "Pembersih Lantai 1 L", Category.ALAT_KEBERSIHAN, 22_000, 3));
        service.addProduct(new Product("P014", "Sapu Ijuk", Category.ALAT_KEBERSIHAN, 35_000, 15));
        // Elektronik
        service.addProduct(new Product("P015", "Lampu LED 12 W", Category.ELEKTRONIK, 45_000, 25));
        service.addProduct(new Product("P016", "Kabel Roll 5 m", Category.ELEKTRONIK, 85_000, 9));
        service.addProduct(new Product("P017", "Rice Cooker 1,8 L", Category.ELEKTRONIK, 350_000, 7));
        service.addProduct(new Product("P018", "Kipas Angin Meja", Category.ELEKTRONIK, 225_000, 12));
    }
}
