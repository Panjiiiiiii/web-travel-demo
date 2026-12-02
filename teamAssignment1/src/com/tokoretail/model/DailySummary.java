package com.tokoretail.model;

import com.tokoretail.util.CurrencyFormatter;

import java.time.LocalDate;
import java.util.ArrayList;

/**
 * Kelas model hasil ringkasan penjualan harian.
 * Rincian per metode pembayaran disimpan dalam tiga ArrayList paralel
 * (nama metode, jumlah transaksi, dan total nominal) dengan indeks yang sama.
 */
public class DailySummary {
    private LocalDate date;
    private double totalRevenue;
    private int transactionCount;
    private int itemsSold;
    private ArrayList<String> methodNames;
    private ArrayList<Integer> methodCounts;
    private ArrayList<Double> methodTotals;

    public DailySummary(LocalDate date) {
        this.date = date;
        this.methodNames = new ArrayList<>();
        this.methodCounts = new ArrayList<>();
        this.methodTotals = new ArrayList<>();
    }

    /** Memasukkan satu transaksi ke dalam ringkasan. */
    public void addTransaction(Transaction trx) {
        totalRevenue += trx.getTotal();
        transactionCount++;
        itemsSold += trx.getTotalQuantity();
        addPaymentMethod(trx.getPayment().getMethodName(), trx.getTotal());
    }

    /** Menambah nominal ke metode pembayaran; membuat entri baru jika belum ada. */
    private void addPaymentMethod(String method, double amount) {
        int index = methodNames.indexOf(method);
        if (index == -1) {
            methodNames.add(method);
            methodCounts.add(1);
            methodTotals.add(amount);
        } else {
            methodCounts.set(index, methodCounts.get(index) + 1);
            methodTotals.set(index, methodTotals.get(index) + amount);
        }
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public int getTransactionCount() {
        return transactionCount;
    }

    public void setTransactionCount(int transactionCount) {
        this.transactionCount = transactionCount;
    }

    public int getItemsSold() {
        return itemsSold;
    }

    public void setItemsSold(int itemsSold) {
        this.itemsSold = itemsSold;
    }

    public ArrayList<String> getMethodNames() {
        return methodNames;
    }

    public ArrayList<Integer> getMethodCounts() {
        return methodCounts;
    }

    public ArrayList<Double> getMethodTotals() {
        return methodTotals;
    }

    @Override
    public String toString() {
        return String.format("Ringkasan %s: %d transaksi, %d item, pendapatan %s",
                date, transactionCount, itemsSold, CurrencyFormatter.format(totalRevenue));
    }
}
