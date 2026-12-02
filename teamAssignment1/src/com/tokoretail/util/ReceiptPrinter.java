package com.tokoretail.util;

import com.tokoretail.model.Transaction;
import com.tokoretail.model.TransactionItem;

/**
 * Utilitas untuk mencetak struk belanja yang rapi ke konsol.
 */
public class ReceiptPrinter {
    private static final int WIDTH = 48;
    private static final String DOUBLE_LINE = "=".repeat(WIDTH);
    private static final String SINGLE_LINE = "-".repeat(WIDTH);

    private ReceiptPrinter() {
    }

    /** Mencetak struk lengkap untuk transaksi yang sudah dibayar. */
    public static void print(Transaction trx) {
        printHeader(trx);
        printItems(trx);
        printTotals(trx);
        printPayment(trx);
        printFooter();
    }

    private static void printHeader(Transaction trx) {
        System.out.println();
        System.out.println(DOUBLE_LINE);
        printCentered("TOKO RETAIL (TR)");
        printCentered("Jl. Asia Afrika No. 10, Bandung");
        printCentered("Telp. (022) 123-4567");
        System.out.println(DOUBLE_LINE);
        System.out.printf("No. Transaksi : %s%n", trx.getId());
        System.out.printf("Tanggal       : %s%n", trx.getDateTime().format(Transaction.DATE_FORMAT));
        System.out.println(SINGLE_LINE);
    }

    private static void printItems(Transaction trx) {
        for (TransactionItem item : trx.getItems()) {
            System.out.println(item.getProduct().getName());
            String qtyPrice = String.format("  %d x %s", item.getQuantity(),
                    CurrencyFormatter.format(item.getUnitPrice()));
            System.out.printf("%-32s%16s%n", qtyPrice, CurrencyFormatter.format(item.getSubtotal()));
        }
        System.out.println(SINGLE_LINE);
    }

    private static void printTotals(Transaction trx) {
        printRow("Subtotal", CurrencyFormatter.format(trx.getSubtotal()));
        printRow("Diskon", CurrencyFormatter.format(-trx.getDiscount())); // tampil negatif jika ada diskon
        printRow("TOTAL", CurrencyFormatter.format(trx.getTotal()));
        System.out.println(SINGLE_LINE);
    }

    private static void printPayment(Transaction trx) {
        System.out.printf("%-12s: %s%n", "Metode Bayar", trx.getPayment().getMethodName());
        System.out.println(trx.getPayment().getPaymentDetail());
        System.out.println(DOUBLE_LINE);
    }

    private static void printFooter() {
        printCentered("Terima kasih telah berbelanja!");
        printCentered("Barang yang sudah dibeli tidak dapat");
        printCentered("ditukar atau dikembalikan.");
        System.out.println(DOUBLE_LINE);
    }

    private static void printRow(String label, String value) {
        System.out.printf("%-32s%16s%n", label, value);
    }

    private static void printCentered(String text) {
        int padding = (WIDTH - text.length()) / 2;
        System.out.println(" ".repeat(Math.max(0, padding)) + text);
    }
}
