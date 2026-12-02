package com.tokoretail.model;

import com.tokoretail.payment.Payment;
import com.tokoretail.util.CurrencyFormatter;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;

/**
 * Kelas model untuk satu transaksi penjualan.
 * Selama transaksi belum dibayar, objek ini berfungsi sebagai keranjang belanja.
 */
public class Transaction {
    /** Format tanggal yang dipakai saat menampilkan transaksi. */
    public static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss");

    private String id;
    private LocalDateTime dateTime;
    private ArrayList<TransactionItem> items;
    private double subtotal;
    private double discount;
    private double total;
    private Payment payment;

    public Transaction(String id) {
        this.id = id;
        this.dateTime = LocalDateTime.now();
        this.items = new ArrayList<>();
    }

    /**
     * Menambahkan produk ke keranjang. Jika produk sudah ada,
     * jumlahnya digabung ke baris yang sama.
     */
    public void addItem(Product product, int quantity) {
        TransactionItem existing = findItem(product.getId());
        if (existing != null) {
            existing.addQuantity(quantity);
        } else {
            items.add(new TransactionItem(product, quantity));
        }
    }

    /** Mencari item di keranjang berdasarkan ID produk; null jika belum ada. */
    public TransactionItem findItem(String productId) {
        for (TransactionItem item : items) {
            if (item.getProduct().getId().equalsIgnoreCase(productId)) {
                return item;
            }
        }
        return null;
    }

    /** Jumlah unit produk tertentu yang sudah ada di keranjang (0 jika belum ada). */
    public int getQuantityInCart(String productId) {
        TransactionItem item = findItem(productId);
        return (item == null) ? 0 : item.getQuantity();
    }

    /** Menjumlahkan subtotal seluruh item lalu menyimpannya ke field subtotal. */
    public double calculateSubtotal() {
        double sum = 0;
        for (int i = 0; i < items.size(); i++) {
            sum += items.get(i).getSubtotal();
        }
        this.subtotal = sum;
        return sum;
    }

    /** Total unit barang di transaksi ini. */
    public int getTotalQuantity() {
        int count = 0;
        for (TransactionItem item : items) {
            count += item.getQuantity();
        }
        return count;
    }

    public boolean isEmpty() {
        return items.isEmpty();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public LocalDateTime getDateTime() {
        return dateTime;
    }

    public void setDateTime(LocalDateTime dateTime) {
        this.dateTime = dateTime;
    }

    public ArrayList<TransactionItem> getItems() {
        return items;
    }

    public void setItems(ArrayList<TransactionItem> items) {
        this.items = items;
    }

    public double getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(double subtotal) {
        this.subtotal = subtotal;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public Payment getPayment() {
        return payment;
    }

    public void setPayment(Payment payment) {
        this.payment = payment;
    }

    @Override
    public String toString() {
        String method = (payment == null) ? "-" : payment.getMethodName();
        return String.format("%s | %s | %3d item | Total %13s | %s",
                id, dateTime.format(DATE_FORMAT), getTotalQuantity(), CurrencyFormatter.format(total), method);
    }
}
