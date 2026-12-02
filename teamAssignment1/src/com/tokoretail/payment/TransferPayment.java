package com.tokoretail.payment;

import com.tokoretail.exception.InvalidPaymentException;

/**
 * Pembayaran melalui transfer bank. Validasi utama: nama bank
 * dan nomor referensi transfer tidak boleh kosong.
 */
public class TransferPayment implements Payment {
    private String bankName;
    private String referenceNumber;

    public TransferPayment(String bankName, String referenceNumber) {
        this.bankName = bankName;
        this.referenceNumber = referenceNumber;
    }

    @Override
    public String getMethodName() {
        return "Transfer";
    }

    @Override
    public void process(double amountDue) throws InvalidPaymentException {
        if (bankName == null || bankName.trim().isEmpty()) {
            throw new InvalidPaymentException("Nama bank tidak boleh kosong.");
        }
        if (referenceNumber == null || referenceNumber.trim().isEmpty()) {
            throw new InvalidPaymentException("Nomor referensi transfer tidak boleh kosong.");
        }
    }

    @Override
    public String getPaymentDetail() {
        return String.format("%-12s: %s%n%-12s: %s", "Bank", bankName, "No. Ref", referenceNumber);
    }

    public String getBankName() {
        return bankName;
    }

    public void setBankName(String bankName) {
        this.bankName = bankName;
    }

    public String getReferenceNumber() {
        return referenceNumber;
    }

    public void setReferenceNumber(String referenceNumber) {
        this.referenceNumber = referenceNumber;
    }

    @Override
    public String toString() {
        return "Transfer " + bankName + " (ref " + referenceNumber + ")";
    }
}
