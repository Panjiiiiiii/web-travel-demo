package com.tokoretail.payment;

import com.tokoretail.exception.InvalidPaymentException;
import com.tokoretail.util.CurrencyFormatter;

/**
 * Pembayaran tunai. Menghitung kembalian dan menolak pembayaran
 * jika uang yang diberikan pelanggan kurang dari total tagihan.
 */
public class CashPayment implements Payment {
    private double amountPaid;
    private double change;

    public CashPayment(double amountPaid) {
        this.amountPaid = amountPaid;
        this.change = 0;
    }

    @Override
    public String getMethodName() {
        return "Tunai";
    }

    @Override
    public void process(double amountDue) throws InvalidPaymentException {
        if (amountPaid < amountDue) {
            double shortage = amountDue - amountPaid;
            throw new InvalidPaymentException("Uang tunai kurang " + CurrencyFormatter.format(shortage)
                    + ". Total tagihan " + CurrencyFormatter.format(amountDue) + ".");
        }
        change = amountPaid - amountDue; // kembalian
    }

    @Override
    public String getPaymentDetail() {
        return String.format("%-12s: %s%n%-12s: %s", "Bayar", CurrencyFormatter.format(amountPaid),
                "Kembalian", CurrencyFormatter.format(change));
    }

    public double getAmountPaid() {
        return amountPaid;
    }

    public void setAmountPaid(double amountPaid) {
        this.amountPaid = amountPaid;
    }

    public double getChange() {
        return change;
    }

    public void setChange(double change) {
        this.change = change;
    }

    @Override
    public String toString() {
        return "Tunai (bayar " + CurrencyFormatter.format(amountPaid)
                + ", kembali " + CurrencyFormatter.format(change) + ")";
    }
}
