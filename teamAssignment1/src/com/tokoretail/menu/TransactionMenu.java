package com.tokoretail.menu;

import com.tokoretail.exception.InsufficientStockException;
import com.tokoretail.exception.InvalidPaymentException;
import com.tokoretail.exception.ProductNotFoundException;
import com.tokoretail.model.Product;
import com.tokoretail.model.Transaction;
import com.tokoretail.payment.CashPayment;
import com.tokoretail.payment.Payment;
import com.tokoretail.payment.TransferPayment;
import com.tokoretail.service.TransactionService;
import com.tokoretail.util.CurrencyFormatter;
import com.tokoretail.util.InputHelper;
import com.tokoretail.util.ReceiptPrinter;
import com.tokoretail.util.TablePrinter;

/**
 * Menu "Transaksi Penjualan Baru": isi keranjang, tinjau, bayar, cetak struk.
 */
public class TransactionMenu {
    private static final String STOP_ZERO = "0";
    private static final String STOP_WORD = "selesai";

    private final TransactionService transactionService;
    private final InputHelper input;

    public TransactionMenu(TransactionService transactionService, InputHelper input) {
        this.transactionService = transactionService;
        this.input = input;
    }

    /** Menjalankan satu alur transaksi dari awal sampai selesai/batal. */
    public void show() {
        System.out.println("\n=== TRANSAKSI PENJUALAN BARU ===");
        Transaction cart = transactionService.startTransaction();
        fillCart(cart);
        if (cart.isEmpty()) {
            System.out.println("Keranjang kosong. Transaksi dibatalkan.");
            return;
        }
        transactionService.applyPricing(cart);
        System.out.println("\n--- KERANJANG BELANJA (" + cart.getId() + ") ---");
        TablePrinter.printCart(cart);
        if (!input.readYesNo("Lanjutkan ke pembayaran? (y/n): ")) {
            System.out.println("Transaksi dibatalkan. Stok produk tidak berubah.");
            return;
        }
        processPayment(cart);
    }

    /** Loop input item sampai kasir mengetik 0 atau "selesai". */
    private void fillCart(Transaction cart) {
        System.out.println("Ketik 0 atau 'selesai' pada ID produk untuk mengakhiri input item.");
        while (true) {
            String productId = input.readString("Masukkan ID produk: ");
            if (productId.equals(STOP_ZERO) || productId.equalsIgnoreCase(STOP_WORD)) {
                break;
            }
            addItem(cart, productId);
        }
    }

    /** Validasi ID dulu, baru minta jumlah, lalu tambahkan ke keranjang. */
    private void addItem(Transaction cart, String productId) {
        try {
            Product product = transactionService.findProduct(productId); // bisa ProductNotFoundException
            System.out.println("  " + product.getName() + " | " + CurrencyFormatter.format(product.getPrice())
                    + " | stok: " + product.getStock() + " | di keranjang: " + cart.getQuantityInCart(product.getId()));
            int qty = input.readInt("Masukkan jumlah: ");
            transactionService.addItemToCart(cart, product.getId(), qty);
            System.out.println("  + " + product.getName() + " x" + qty + " ditambahkan (total di keranjang: "
                    + cart.getQuantityInCart(product.getId()) + ")");
        } catch (ProductNotFoundException | InsufficientStockException e) {
            System.out.println("  [!] " + e.getMessage()); // eksepsi custom
        } catch (IllegalArgumentException e) {
            System.out.println("  [!] " + e.getMessage()); // jumlah nol/negatif
        }
    }

    /** Mengulang pembayaran jika gagal, sampai sukses atau kasir membatalkan. */
    private void processPayment(Transaction cart) {
        while (true) {
            Payment payment = choosePayment(cart.getTotal());
            try {
                Transaction saved = transactionService.createTransaction(cart, payment);
                System.out.println("Pembayaran berhasil! Transaksi " + saved.getId() + " disimpan.");
                ReceiptPrinter.print(saved);
                return;
            } catch (InvalidPaymentException e) {
                System.out.println("  [!] Pembayaran gagal: " + e.getMessage());
                if (!input.readYesNo("Ulangi pembayaran? (y/n): ")) {
                    System.out.println("Transaksi dibatalkan. Stok produk tidak berubah.");
                    return;
                }
            } catch (ProductNotFoundException | InsufficientStockException e) {
                System.out.println("  [!] Transaksi gagal: " + e.getMessage());
                return;
            }
        }
    }

    private Payment choosePayment(double total) {
        System.out.println("\nTotal yang harus dibayar: " + CurrencyFormatter.format(total));
        System.out.println("Metode pembayaran:");
        System.out.println("  1. Tunai");
        System.out.println("  2. Transfer");
        int method = input.readIntInRange("Pilih metode pembayaran (1-2): ", 1, 2);
        if (method == 1) {
            double cash = input.readPositiveDouble("Masukkan jumlah uang tunai (Rp): ");
            return new CashPayment(cash);
        }
        String bank = input.readString("Masukkan nama bank: ");
        String reference = input.readLine("Masukkan nomor referensi transfer: ");
        return new TransferPayment(bank, reference);
    }
}
