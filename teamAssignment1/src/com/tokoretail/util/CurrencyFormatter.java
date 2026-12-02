package com.tokoretail.util;

/**
 * Utilitas format mata uang Rupiah, contoh: 15000 menjadi "Rp 15.000".
 * Pemisah ribuan dibuat manual dengan titik agar tidak bergantung pada locale komputer.
 */
public class CurrencyFormatter {
    private static final String PREFIX = "Rp ";

    private CurrencyFormatter() {
        // kelas utilitas, tidak perlu dibuat objeknya
    }

    /** Memformat nilai (dibulatkan ke rupiah terdekat) menjadi teks Rupiah. */
    public static String format(double amount) {
        long rounded = Math.round(amount);
        String sign = (rounded < 0) ? "-" : "";
        return sign + PREFIX + groupThousands(Math.abs(rounded));
    }

    /** Menyisipkan titik setiap tiga digit dari kanan. */
    private static String groupThousands(long value) {
        String digits = String.valueOf(value);
        StringBuilder result = new StringBuilder();
        int counter = 0;
        for (int i = digits.length() - 1; i >= 0; i--) {
            if (counter > 0 && counter % 3 == 0) {
                result.insert(0, '.');
            }
            result.insert(0, digits.charAt(i));
            counter++;
        }
        return result.toString();
    }
}
