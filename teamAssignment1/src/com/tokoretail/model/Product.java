package com.tokoretail.model;

import com.tokoretail.util.CurrencyFormatter;

/**
 * Kelas model yang merepresentasikan satu produk di toko,
 * lengkap dengan harga, stok, dan jumlah yang sudah terjual.
 */
public class Product {
    /** Batas stok menipis: produk dengan stok di bawah nilai ini dianggap menipis. */
    public static final int LOW_STOCK_THRESHOLD = 10;

    private String id;
    private String name;
    private Category category;
    private double price;
    private int stock;
    private int soldCount;

    /**
     * Membuat produk baru dengan jumlah terjual awal = 0.
     */
    public Product(String id, String name, Category category, double price, int stock) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.stock = stock;
        this.soldCount = 0;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public int getStock() {
        return stock;
    }

    public void setStock(int stock) {
        this.stock = stock;
    }

    public int getSoldCount() {
        return soldCount;
    }

    public void setSoldCount(int soldCount) {
        this.soldCount = soldCount;
    }

    /** Mengurangi stok sebanyak qty (validasi dilakukan di ProductService). */
    public void reduceStock(int qty) {
        this.stock -= qty;
    }

    /** Menambah stok sebanyak qty (dipakai saat restock manual). */
    public void addStock(int qty) {
        this.stock += qty;
    }

    /** Menambah jumlah unit yang sudah terjual. */
    public void addSoldCount(int qty) {
        this.soldCount += qty;
    }

    /** Mengembalikan true jika stok di bawah batas stok menipis. */
    public boolean isLowStock() {
        return stock < LOW_STOCK_THRESHOLD;
    }

    @Override
    public String toString() {
        return id + " - " + name + " [" + category.getDisplayName() + "] " + CurrencyFormatter.format(price)
                + " | stok: " + stock + " | terjual: " + soldCount;
    }
}
