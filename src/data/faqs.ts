import type { Faq } from "./routes";

/** General FAQ shown on the home page. DUMMY policies for demo purposes. */
export const homeFaqs: Faq[] = [
  {
    q: "Apa itu travel door to door?",
    a: "Layanan travel yang menjemput Anda langsung di alamat rumah, kos, atau kantor, lalu mengantar sampai alamat tujuan. Anda tidak perlu ke terminal atau pool.",
  },
  {
    q: "Bagaimana cara memesan kursi?",
    a: "Isi formulir Pesan Kursi atau klik tombol WhatsApp. Admin akan mengonfirmasi jadwal, titik jemput, dan total harga sebelum Anda membayar.",
  },
  {
    q: "Kapan pembayaran dilakukan?",
    a: "Pembayaran dilakukan setelah admin mengonfirmasi kursi, melalui transfer bank atau tunai kepada sopir saat penjemputan.",
  },
  {
    q: "Apakah bisa membatalkan atau mengubah jadwal?",
    a: "Bisa, gratis jika diinformasikan paling lambat 6 jam sebelum keberangkatan. Pembatalan mendadak dapat dikenakan biaya 25% dari harga tiket.",
  },
];
