package com.tokoretail.model;

/**
 * Enum kategori produk yang dijual di Toko Retail (TR).
 * Setiap kategori memiliki nama tampilan (displayName) yang ramah dibaca pengguna.
 */
public enum Category {
    MAKANAN("Makanan"),
    MINUMAN("Minuman"),
    ALAT_KEBERSIHAN("Alat Kebersihan"),
    ELEKTRONIK("Elektronik");

    private final String displayName;

    Category(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    @Override
    public String toString() {
        return displayName;
    }
}
