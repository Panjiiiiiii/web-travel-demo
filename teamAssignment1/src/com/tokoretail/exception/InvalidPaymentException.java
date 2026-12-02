package com.tokoretail.exception;

/**
 * Eksepsi yang dilempar ketika pembayaran tidak valid,
 * misalnya uang tunai kurang atau nomor referensi transfer kosong.
 */
public class InvalidPaymentException extends Exception {
    private static final long serialVersionUID = 1L;

    public InvalidPaymentException(String message) {
        super(message);
    }
}
