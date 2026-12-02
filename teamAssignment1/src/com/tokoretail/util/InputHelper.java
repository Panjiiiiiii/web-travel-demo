package com.tokoretail.util;

import java.util.InputMismatchException;
import java.util.Scanner;

/**
 * Pembungkus Scanner agar semua input aman: input angka yang salah
 * ditangkap (InputMismatchException) dan pengguna diminta mengulang.
 *
 * Jika program dijalankan dengan -Dtokoretail.echo=true, setiap input yang dibaca
 * akan dicetak ulang ke layar. Ini berguna saat input dialirkan (pipe) dari file
 * supaya hasil pengujian di sample-output mudah dibaca.
 */
public class InputHelper {
    private final Scanner scanner;
    private final boolean echoInput;

    public InputHelper(Scanner scanner) {
        this.scanner = scanner;
        this.echoInput = Boolean.getBoolean("tokoretail.echo");
    }

    /** Membaca bilangan bulat; mengulang jika input bukan angka. */
    public int readInt(String prompt) {
        while (true) {
            System.out.print(prompt);
            try {
                int value = scanner.nextInt();
                scanner.nextLine(); // buang sisa baris (enter)
                echo(String.valueOf(value));
                return value;
            } catch (InputMismatchException e) {
                String wrong = scanner.nextLine(); // bersihkan buffer dari input yang salah
                echo(wrong);
                System.out.println("  [!] Input harus berupa angka bulat. Silakan coba lagi.");
            }
        }
    }

    /** Membaca bilangan bulat dalam rentang [min, max]. */
    public int readIntInRange(String prompt, int min, int max) {
        while (true) {
            int value = readInt(prompt);
            if (value >= min && value <= max) {
                return value;
            }
            System.out.println("  [!] Pilihan harus di antara " + min + " sampai " + max + ".");
        }
    }

    /** Membaca bilangan bulat yang lebih dari 0 (untuk stok/jumlah). */
    public int readPositiveInt(String prompt) {
        while (true) {
            int value = readInt(prompt);
            if (value > 0) {
                return value;
            }
            System.out.println("  [!] Nilai harus lebih dari 0 (tidak boleh nol/negatif).");
        }
    }

    /** Membaca bilangan desimal; mengulang jika input bukan angka. */
    public double readDouble(String prompt) {
        while (true) {
            System.out.print(prompt);
            try {
                double value = scanner.nextDouble();
                scanner.nextLine();
                echo(value == Math.floor(value) ? String.valueOf((long) value) : String.valueOf(value));
                return value;
            } catch (InputMismatchException e) {
                String wrong = scanner.nextLine();
                echo(wrong);
                System.out.println("  [!] Input harus berupa angka. Silakan coba lagi.");
            }
        }
    }

    /** Membaca bilangan desimal yang lebih dari 0 (untuk harga/uang). */
    public double readPositiveDouble(String prompt) {
        while (true) {
            double value = readDouble(prompt);
            if (value > 0) {
                return value;
            }
            System.out.println("  [!] Nilai harus lebih dari 0 (tidak boleh nol/negatif).");
        }
    }

    /** Membaca teks yang tidak boleh kosong. */
    public String readString(String prompt) {
        while (true) {
            String value = readLine(prompt);
            if (!value.isEmpty()) {
                return value;
            }
            System.out.println("  [!] Input tidak boleh kosong.");
        }
    }

    /** Membaca satu baris teks apa adanya (boleh kosong), sudah di-trim. */
    public String readLine(String prompt) {
        System.out.print(prompt);
        String value = scanner.nextLine().trim();
        echo(value);
        return value;
    }

    /** Membaca jawaban y/n; mengembalikan true untuk "y". */
    public boolean readYesNo(String prompt) {
        while (true) {
            String answer = readLine(prompt).toLowerCase();
            if (answer.equals("y") || answer.equals("ya")) {
                return true;
            } else if (answer.equals("n") || answer.equals("tidak")) {
                return false;
            }
            System.out.println("  [!] Jawab dengan 'y' atau 'n'.");
        }
    }

    private void echo(String value) {
        if (echoInput) {
            System.out.println(value);
        }
    }
}
