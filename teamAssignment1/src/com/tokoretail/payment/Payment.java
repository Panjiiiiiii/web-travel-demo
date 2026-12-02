package com.tokoretail.payment;

import com.tokoretail.exception.InvalidPaymentException;

/**
 * Kontrak (interface) untuk semua metode pembayaran.
 * Dengan interface ini, TransactionService cukup memanggil process()
 * tanpa perlu tahu apakah pembayarannya tunai atau transfer (polimorfisme).
 */
public interface Payment {

    /** Nama metode pembayaran, misalnya "Tunai" atau "Transfer". */
    String getMethodName();

    /**
     * Memproses pembayaran sebesar amountDue.
     *
     * @throws InvalidPaymentException jika pembayaran tidak valid
     */
    void process(double amountDue) throws InvalidPaymentException;

    /** Keterangan pembayaran untuk dicetak di struk. */
    String getPaymentDetail();
}
