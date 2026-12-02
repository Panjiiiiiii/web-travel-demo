package com.tokoretail.service;

import com.tokoretail.exception.InsufficientStockException;
import com.tokoretail.exception.InvalidPaymentException;
import com.tokoretail.exception.ProductNotFoundException;
import com.tokoretail.model.Product;
import com.tokoretail.model.Transaction;
import com.tokoretail.model.TransactionItem;
import com.tokoretail.payment.Payment;

import java.time.LocalDateTime;
import java.util.ArrayList;

/**
 * Layanan transaksi penjualan: mengelola keranjang, menghitung diskon,
 * memproses pembayaran, dan menyimpan riwayat transaksi.
 */
public class TransactionService {
    /** Batas subtotal untuk diskon 10%. */
    public static final double DISCOUNT_HIGH_THRESHOLD = 500_000;
    /** Persentase diskon untuk subtotal >= DISCOUNT_HIGH_THRESHOLD. */
    public static final double DISCOUNT_HIGH_RATE = 0.10;
    /** Batas subtotal untuk diskon 5%. */
    public static final double DISCOUNT_LOW_THRESHOLD = 200_000;
    /** Persentase diskon untuk subtotal >= DISCOUNT_LOW_THRESHOLD. */
    public static final double DISCOUNT_LOW_RATE = 0.05;

    private static final String ID_FORMAT = "TRX-%04d";

    private ArrayList<Transaction> transactions;
    private ProductService productService;
    private int nextNumber;

    public TransactionService(ProductService productService) {
        this.productService = productService;
        this.transactions = new ArrayList<>();
        this.nextNumber = 1;
    }

    /**
     * Membuat keranjang baru. Nomor transaksi baru "dipakai" ketika transaksi
     * berhasil disimpan, sehingga transaksi yang dibatalkan tidak membuat nomor loncat.
     */
    public Transaction startTransaction() {
        return new Transaction(String.format(ID_FORMAT, nextNumber));
    }

    /** Mencari produk untuk dimasukkan ke keranjang. */
    public Product findProduct(String productId) throws ProductNotFoundException {
        return productService.findById(productId);
    }

    /**
     * Menambahkan item ke keranjang setelah memvalidasi jumlah, keberadaan produk,
     * dan stok (termasuk jumlah produk yang sama yang sudah ada di keranjang).
     */
    public Product addItemToCart(Transaction cart, String productId, int qty)
            throws ProductNotFoundException, InsufficientStockException {
        if (qty <= 0) {
            throw new IllegalArgumentException("Jumlah harus lebih dari 0.");
        }
        Product product = productService.findById(productId);
        int totalRequested = cart.getQuantityInCart(product.getId()) + qty;
        productService.validateStock(product, totalRequested);
        cart.addItem(product, qty);
        return product;
    }

    /** Menghitung diskon berdasarkan aturan bertingkat (lihat konstanta di atas). */
    public double calculateDiscount(double subtotal) {
        if (subtotal >= DISCOUNT_HIGH_THRESHOLD) {
            return subtotal * DISCOUNT_HIGH_RATE;
        } else if (subtotal >= DISCOUNT_LOW_THRESHOLD) {
            return subtotal * DISCOUNT_LOW_RATE;
        } else {
            return 0;
        }
    }

    /** Mengisi subtotal, diskon, dan total pada keranjang. */
    public void applyPricing(Transaction cart) {
        double subtotal = cart.calculateSubtotal();
        double discount = calculateDiscount(subtotal);
        cart.setDiscount(discount);
        cart.setTotal(subtotal - discount);
    }

    /**
     * Menyelesaikan transaksi. Urutan langkah:
     * 1) validasi ulang stok, 2) hitung harga, 3) proses pembayaran,
     * 4) baru setelah pembayaran sukses: kurangi stok + tambah soldCount, 5) simpan.
     * Jika pembayaran gagal, eksepsi dilempar dan stok tidak berubah sama sekali.
     */
    public Transaction createTransaction(Transaction cart, Payment payment)
            throws ProductNotFoundException, InsufficientStockException, InvalidPaymentException {
        if (cart.isEmpty()) {
            throw new IllegalStateException("Keranjang masih kosong.");
        }
        validateCartStock(cart);
        applyPricing(cart);
        payment.process(cart.getTotal()); // bisa melempar InvalidPaymentException
        commitStock(cart);
        cart.setPayment(payment);
        cart.setDateTime(LocalDateTime.now());
        transactions.add(cart);
        nextNumber++;
        return cart;
    }

    private void validateCartStock(Transaction cart) throws InsufficientStockException {
        for (TransactionItem item : cart.getItems()) {
            productService.validateStock(item.getProduct(), item.getQuantity());
        }
    }

    private void commitStock(Transaction cart) throws ProductNotFoundException, InsufficientStockException {
        for (TransactionItem item : cart.getItems()) {
            productService.reduceStock(item.getProduct().getId(), item.getQuantity());
            item.getProduct().addSoldCount(item.getQuantity());
        }
    }

    public ArrayList<Transaction> getAllTransactions() {
        return transactions;
    }
}
