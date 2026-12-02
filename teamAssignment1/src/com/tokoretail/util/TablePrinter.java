package com.tokoretail.util;

import com.tokoretail.model.Product;
import com.tokoretail.model.Transaction;
import com.tokoretail.model.TransactionItem;

import java.util.ArrayList;

/**
 * Utilitas untuk mencetak tabel produk dan isi keranjang dengan printf.
 */
public class TablePrinter {
    private static final String PRODUCT_LINE = "-".repeat(86);
    private static final String CART_LINE = "-".repeat(70);

    private TablePrinter() {
    }

    /** Mencetak daftar produk sebagai tabel; menampilkan pesan jika daftar kosong. */
    public static void printProducts(ArrayList<Product> products) {
        if (products.isEmpty()) {
            System.out.println("  (Tidak ada produk yang cocok.)");
            return;
        }
        System.out.println(PRODUCT_LINE);
        System.out.printf("| %-5s | %-26s | %-15s | %13s | %5s | %7s |%n",
                "ID", "Nama Produk", "Kategori", "Harga", "Stok", "Terjual");
        System.out.println(PRODUCT_LINE);
        for (Product p : products) {
            String flag = p.isLowStock() ? "*" : " "; // tanda bintang = stok menipis
            System.out.printf("| %-5s | %-26s | %-15s | %13s | %4d%s | %7d |%n",
                    p.getId(), p.getName(), p.getCategory().getDisplayName(),
                    CurrencyFormatter.format(p.getPrice()), p.getStock(), flag, p.getSoldCount());
        }
        System.out.println(PRODUCT_LINE);
        System.out.println("  Jumlah produk: " + products.size() + "   (* = stok menipis, < "
                + Product.LOW_STOCK_THRESHOLD + " unit)");
    }

    /** Mencetak isi keranjang beserta subtotal, diskon, dan total. */
    public static void printCart(Transaction cart) {
        System.out.println(CART_LINE);
        System.out.printf("| %-3s | %-26s | %4s | %12s | %13s |%n", "No", "Produk", "Qty", "Harga", "Subtotal");
        System.out.println(CART_LINE);
        ArrayList<TransactionItem> items = cart.getItems();
        for (int i = 0; i < items.size(); i++) {
            TransactionItem item = items.get(i);
            System.out.printf("| %-3d | %-26s | %4d | %12s | %13s |%n", i + 1, item.getProduct().getName(),
                    item.getQuantity(), CurrencyFormatter.format(item.getUnitPrice()),
                    CurrencyFormatter.format(item.getSubtotal()));
        }
        System.out.println(CART_LINE);
        printAmountLine("Subtotal", cart.getSubtotal());
        printAmountLine("Diskon", -cart.getDiscount());
        printAmountLine("TOTAL", cart.getTotal());
    }

    private static void printAmountLine(String label, double amount) {
        System.out.printf("%52s : %13s%n", label, CurrencyFormatter.format(amount));
    }
}
