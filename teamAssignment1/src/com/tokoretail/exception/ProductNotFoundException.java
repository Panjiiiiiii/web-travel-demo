package com.tokoretail.exception;

/**
 * Eksepsi yang dilempar ketika produk dengan ID tertentu tidak ditemukan.
 */
public class ProductNotFoundException extends Exception {
    private static final long serialVersionUID = 1L;

    public ProductNotFoundException(String productId) {
        super("Produk dengan ID '" + productId + "' tidak ditemukan.");
    }
}
