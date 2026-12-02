package com.tokoretail.service;

import com.tokoretail.model.DailySummary;
import com.tokoretail.model.Product;
import com.tokoretail.model.Transaction;

import java.time.LocalDate;
import java.util.ArrayList;

/**
 * Layanan laporan dan analitik: ringkasan harian, stok menipis,
 * dan produk terlaris.
 */
public class ReportService {
    /** Jumlah default produk terlaris yang ditampilkan. */
    public static final int DEFAULT_TOP_N = 3;

    private ProductService productService;
    private TransactionService transactionService;

    public ReportService(ProductService productService, TransactionService transactionService) {
        this.productService = productService;
        this.transactionService = transactionService;
    }

    /** Merangkum semua transaksi pada tanggal tertentu. */
    public DailySummary getDailySummary(LocalDate date) {
        DailySummary summary = new DailySummary(date);
        for (Transaction trx : transactionService.getAllTransactions()) {
            if (trx.getDateTime().toLocalDate().equals(date)) {
                summary.addTransaction(trx);
            }
        }
        return summary;
    }

    /** Daftar produk dengan stok di bawah Product.LOW_STOCK_THRESHOLD. */
    public ArrayList<Product> getLowStockProducts() {
        ArrayList<Product> result = new ArrayList<>();
        for (Product product : productService.getAllProducts()) {
            if (product.isLowStock()) {
                result.add(product);
            }
        }
        return result;
    }

    /** Versi default: 3 produk terlaris. */
    public ArrayList<Product> getTopSellingProducts() {
        return getTopSellingProducts(DEFAULT_TOP_N);
    }

    /**
     * Mengambil n produk terlaris (soldCount > 0) dengan selection sort manual
     * pada salinan ArrayList, sehingga urutan data asli tidak berubah.
     */
    public ArrayList<Product> getTopSellingProducts(int n) {
        ArrayList<Product> sorted = copySoldProducts();
        selectionSortBySoldDesc(sorted);
        ArrayList<Product> top = new ArrayList<>();
        for (int i = 0; i < sorted.size() && i < n; i++) {
            top.add(sorted.get(i));
        }
        return top;
    }

    private ArrayList<Product> copySoldProducts() {
        ArrayList<Product> copy = new ArrayList<>();
        for (Product product : productService.getAllProducts()) {
            if (product.getSoldCount() > 0) {
                copy.add(product);
            }
        }
        return copy;
    }

    /** Selection sort menurun berdasarkan soldCount. */
    private void selectionSortBySoldDesc(ArrayList<Product> list) {
        for (int i = 0; i < list.size() - 1; i++) {
            int maxIndex = i;
            for (int j = i + 1; j < list.size(); j++) {
                if (list.get(j).getSoldCount() > list.get(maxIndex).getSoldCount()) {
                    maxIndex = j;
                }
            }
            // tukar posisi elemen i dengan elemen terbesar yang ditemukan
            Product temp = list.get(i);
            list.set(i, list.get(maxIndex));
            list.set(maxIndex, temp);
        }
    }
}
