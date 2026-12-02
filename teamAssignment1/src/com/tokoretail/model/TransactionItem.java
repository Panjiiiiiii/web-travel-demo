package com.tokoretail.model;

import com.tokoretail.util.CurrencyFormatter;

/**
 * Satu baris item di dalam transaksi (keranjang).
 * Harga satuan disimpan sebagai snapshot saat item ditambahkan,
 * sehingga perubahan harga produk di kemudian hari tidak mengubah transaksi lama.
 */
public class TransactionItem {
    private Product product;
    private int quantity;
    private double unitPrice;

    public TransactionItem(Product product, int quantity) {
        this.product = product;
        this.quantity = quantity;
        this.unitPrice = product.getPrice(); // snapshot harga
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public double getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(double unitPrice) {
        this.unitPrice = unitPrice;
    }

    /** Menambah jumlah item (dipakai jika produk yang sama ditambahkan lagi ke keranjang). */
    public void addQuantity(int qty) {
        this.quantity += qty;
    }

    /** Subtotal = harga satuan x jumlah. */
    public double getSubtotal() {
        return unitPrice * quantity;
    }

    @Override
    public String toString() {
        return product.getName() + " x" + quantity + " @" + CurrencyFormatter.format(unitPrice)
                + " = " + CurrencyFormatter.format(getSubtotal());
    }
}
