package com.tokoretail.exception;

/**
 * Eksepsi yang dilempar ketika jumlah yang diminta melebihi stok tersedia.
 */
public class InsufficientStockException extends Exception {
    private static final long serialVersionUID = 1L;

    public InsufficientStockException(String productName, int requested, int available) {
        super("Stok " + productName + " tidak cukup. Diminta: " + requested
                + ", tersedia: " + available + ".");
    }
}
