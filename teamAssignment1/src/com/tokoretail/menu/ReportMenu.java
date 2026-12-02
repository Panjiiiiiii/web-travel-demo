package com.tokoretail.menu;

import com.tokoretail.model.DailySummary;
import com.tokoretail.model.Product;
import com.tokoretail.model.Transaction;
import com.tokoretail.service.ReportService;
import com.tokoretail.service.TransactionService;
import com.tokoretail.util.CurrencyFormatter;
import com.tokoretail.util.InputHelper;
import com.tokoretail.util.TablePrinter;

import java.time.LocalDate;
import java.util.ArrayList;

/**
 * Menu "Laporan & Analitik": ringkasan harian, stok menipis,
 * produk terlaris, dan riwayat transaksi.
 */
public class ReportMenu {
    private final ReportService reportService;
    private final TransactionService transactionService;
    private final InputHelper input;

    public ReportMenu(ReportService reportService, TransactionService transactionService, InputHelper input) {
        this.reportService = reportService;
        this.transactionService = transactionService;
        this.input = input;
    }

    /** Menampilkan sub-menu sampai pengguna memilih 0 (Kembali). */
    public void show() {
        boolean running = true;
        while (running) {
            printMenu();
            int choice = input.readIntInRange("Pilih menu (0-4): ", 0, 4);
            switch (choice) {
                case 1 -> showDailySummary();
                case 2 -> showLowStock();
                case 3 -> showTopSelling();
                case 4 -> showHistory();
                case 0 -> running = false;
                default -> System.out.println("Pilihan tidak dikenal.");
            }
        }
    }

    private void printMenu() {
        System.out.println();
        System.out.println("=== LAPORAN & ANALITIK ===");
        System.out.println("1. Ringkasan penjualan hari ini");
        System.out.println("2. Produk stok menipis (< " + Product.LOW_STOCK_THRESHOLD + " unit)");
        System.out.println("3. " + ReportService.DEFAULT_TOP_N + " produk terlaris");
        System.out.println("4. Riwayat semua transaksi");
        System.out.println("0. Kembali");
    }

    private void showDailySummary() {
        DailySummary summary = reportService.getDailySummary(LocalDate.now());
        System.out.println("\n--- RINGKASAN PENJUALAN " + summary.getDate() + " ---");
        System.out.printf("%-24s: %d%n", "Jumlah transaksi", summary.getTransactionCount());
        System.out.printf("%-24s: %d unit%n", "Jumlah item terjual", summary.getItemsSold());
        System.out.printf("%-24s: %s%n", "Total pendapatan", CurrencyFormatter.format(summary.getTotalRevenue()));
        System.out.println("Rincian per metode pembayaran:");
        if (summary.getMethodNames().isEmpty()) {
            System.out.println("  (Belum ada transaksi hari ini.)");
        }
        for (int i = 0; i < summary.getMethodNames().size(); i++) {
            System.out.printf("  - %-10s: %d transaksi, %s%n", summary.getMethodNames().get(i),
                    summary.getMethodCounts().get(i), CurrencyFormatter.format(summary.getMethodTotals().get(i)));
        }
    }

    private void showLowStock() {
        System.out.println("\n--- PRODUK STOK MENIPIS ---");
        TablePrinter.printProducts(reportService.getLowStockProducts());
    }

    private void showTopSelling() {
        ArrayList<Product> top = reportService.getTopSellingProducts();
        System.out.println("\n--- " + ReportService.DEFAULT_TOP_N + " PRODUK TERLARIS ---");
        if (top.isEmpty()) {
            System.out.println("  (Belum ada produk yang terjual.)");
            return;
        }
        for (int i = 0; i < top.size(); i++) {
            Product p = top.get(i);
            System.out.printf("  %d. %-26s terjual %d unit%n", i + 1, p.getName(), p.getSoldCount());
        }
    }

    private void showHistory() {
        ArrayList<Transaction> all = transactionService.getAllTransactions();
        System.out.println("\n--- RIWAYAT SEMUA TRANSAKSI ---");
        if (all.isEmpty()) {
            System.out.println("  (Belum ada transaksi.)");
            return;
        }
        for (Transaction trx : all) {
            System.out.println("  " + trx);
        }
        System.out.println("  Total: " + all.size() + " transaksi");
    }
}
