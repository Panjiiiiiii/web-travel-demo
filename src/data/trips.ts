/**
 * Open trips (shared tour packages).
 * DUMMY: itineraries, quotas and remaining seats are demo data.
 */
import type { Faq } from "./routes";

export type Trip = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  destination: string;
  durationLabel: string;
  startDate: string; // ISO yyyy-mm-dd
  endDate: string;
  meetingPoint: string;
  pricePerPerson: number;
  quota: number;
  seatsLeft: number;
  summary: string;
  itinerary: { time: string; activity: string }[];
  includes: string[];
  excludes: string[];
  bring: string[];
  faqs: Faq[];
  relatedPosts: string[];
  imageLabel: string;
};

export const trips: Trip[] = [
  {
    slug: "pantai-pacitan-2h1m",
    name: "Open Trip Pantai Pacitan 2 Hari 1 Malam",
    seoTitle: "Open Trip Pantai Pacitan 2H1M",
    seoDescription:
      "Open trip Pantai Pacitan 12–13 Desember 2026 dari Malang, Rp 450.000/orang: Pantai Klayar, Goa Gong, dan penginapan. Kursi terbatas, daftar via WhatsApp.",
    destination: "Pacitan",
    durationLabel: "2 hari 1 malam",
    startDate: "2026-12-12",
    endDate: "2026-12-13",
    meetingPoint: "Kantor Maju Jaya, Kota Malang (berangkat 04.00 WIB)",
    pricePerPerson: 450000,
    quota: 14,
    seatsLeft: 6,
    summary:
      "Menyusuri pantai-pantai karang di selatan Pacitan: seruling samudra Pantai Klayar, pasir putih Pantai Srau, dan megahnya Goa Gong. Cocok untuk yang ingin liburan akhir tahun tanpa repot menyetir sendiri.",
    itinerary: [
      { time: "Hari 1 – 04.00", activity: "Kumpul dan berangkat dari Malang" },
      { time: "Hari 1 – 11.00", activity: "Tiba di Pacitan, makan siang, kunjungan Goa Gong" },
      { time: "Hari 1 – 15.00", activity: "Pantai Klayar sampai matahari terbenam" },
      { time: "Hari 1 – 19.00", activity: "Check-in homestay, makan malam seafood" },
      { time: "Hari 2 – 06.00", activity: "Pantai Srau dan Pantai Watu Karung" },
      { time: "Hari 2 – 13.00", activity: "Oleh-oleh lalu perjalanan pulang, tiba di Malang ± 21.00" },
    ],
    includes: ["Transport Hiace PP Malang–Pacitan", "1 malam homestay (sekamar 3–4 orang)", "3x makan", "Tiket masuk wisata", "Pemandu lokal"],
    excludes: ["Pengeluaran pribadi dan oleh-oleh", "Sewa ATV atau perahu"],
    bring: ["Baju ganti dan baju renang", "Sandal pantai", "Tabir surya dan topi", "Obat pribadi"],
    faqs: [
      { q: "Apakah boleh membawa anak?", a: "Boleh. Anak di atas 3 tahun dihitung sebagai peserta dewasa karena mendapat kursi sendiri." },
      { q: "Bagaimana jika trip batal karena cuaca?", a: "Jadwal akan dipindah ke tanggal lain atau dana dikembalikan penuh sesuai pilihan Anda." },
    ],
    relatedPosts: ["tips-travel-malang-pacitan-aman-nyaman"],
    imageLabel: "Foto: Pantai Klayar Pacitan dengan batu karang",
  },
  {
    slug: "bromo-sunrise-1-hari",
    name: "Open Trip Bromo Sunrise 1 Hari",
    seoTitle: "Open Trip Bromo Sunrise 1 Hari",
    seoDescription:
      "Open trip Bromo sunrise 19 Desember 2026 dari Malang, Rp 350.000/orang. Jeep, Penanjakan, kawah, dan Pasir Berbisik. Sisa kursi terbatas, daftar via WhatsApp.",
    destination: "Gunung Bromo",
    durationLabel: "1 hari (berangkat dini hari)",
    startDate: "2026-12-19",
    endDate: "2026-12-19",
    meetingPoint: "Kantor Maju Jaya, Kota Malang (berangkat 00.30 WIB)",
    pricePerPerson: 350000,
    quota: 14,
    seatsLeft: 3,
    summary:
      "Menikmati matahari terbit dari Penanjakan, lalu turun ke lautan pasir dengan jeep 4x4 menuju kawah Bromo, Pura Luhur Poten, Pasir Berbisik, dan Bukit Teletubbies. Pulang sebelum sore.",
    itinerary: [
      { time: "00.30", activity: "Penjemputan dan berangkat dari Malang" },
      { time: "03.00", activity: "Tiba di Tumpang/Gubugklakah, pindah ke jeep" },
      { time: "04.30", activity: "Menunggu sunrise di Penanjakan" },
      { time: "07.00", activity: "Kawah Bromo dan Pura Luhur Poten" },
      { time: "09.30", activity: "Pasir Berbisik dan Bukit Teletubbies" },
      { time: "13.00", activity: "Tiba kembali di Malang" },
    ],
    includes: ["Transport Malang PP", "Jeep 4x4 (1 jeep untuk 6 orang)", "Tiket masuk TNBTS", "Sarapan", "Pemandu"],
    excludes: ["Sewa kuda di area kawah", "Sewa jaket"],
    bring: ["Jaket tebal, sarung tangan, kupluk", "Masker atau buff untuk debu", "Sepatu yang nyaman", "Senter kecil"],
    faqs: [
      { q: "Seberapa dingin di Penanjakan?", a: "Suhu dini hari di Desember bisa 5–10°C. Bawa jaket tebal dan sarung tangan." },
      { q: "Apakah perlu naik tangga ke kawah?", a: "Ya, ada sekitar 250 anak tangga. Peserta yang tidak kuat boleh menunggu di bawah." },
    ],
    relatedPosts: ["persiapan-open-trip-bromo-sunrise"],
    imageLabel: "Foto: matahari terbit di Gunung Bromo dari Penanjakan",
  },
  {
    slug: "kawah-ijen-banyuwangi-2h1m",
    name: "Open Trip Kawah Ijen & Banyuwangi 2 Hari 1 Malam",
    seoTitle: "Open Trip Kawah Ijen 2H1M",
    seoDescription:
      "Open trip Kawah Ijen & Banyuwangi 26–27 Desember 2026 dari Malang, Rp 650.000/orang: blue fire, Pantai Pulau Merah, penginapan. Daftar via WhatsApp.",
    destination: "Kawah Ijen, Banyuwangi",
    durationLabel: "2 hari 1 malam",
    startDate: "2026-12-26",
    endDate: "2026-12-27",
    meetingPoint: "Kantor Maju Jaya, Kota Malang (berangkat 08.00 WIB)",
    pricePerPerson: 650000,
    quota: 14,
    seatsLeft: 9,
    summary:
      "Mendaki Kawah Ijen pada dini hari untuk melihat api biru dan danau kawah berwarna toska, lalu bersantai di Pantai Pulau Merah. Paket lengkap untuk menutup tahun 2026.",
    itinerary: [
      { time: "Hari 1 – 08.00", activity: "Berangkat dari Malang menuju Banyuwangi" },
      { time: "Hari 1 – 16.00", activity: "Check-in penginapan di Licin, istirahat" },
      { time: "Hari 2 – 00.30", activity: "Menuju Paltuding, mulai pendakian ± 3 km" },
      { time: "Hari 2 – 03.30", activity: "Blue fire dan sunrise di bibir kawah" },
      { time: "Hari 2 – 10.00", activity: "Sarapan lalu ke Pantai Pulau Merah" },
      { time: "Hari 2 – 14.00", activity: "Perjalanan pulang, tiba di Malang ± 22.00" },
    ],
    includes: ["Transport Hiace PP", "1 malam penginapan", "4x makan", "Tiket masuk Ijen dan pantai", "Pemandu dan masker gas"],
    excludes: ["Ojek troli di jalur pendakian", "Pengeluaran pribadi"],
    bring: ["Jaket dan sarung tangan", "Sepatu trekking", "Headlamp", "Air minum 1 liter"],
    faqs: [
      { q: "Apakah pendakian Ijen berat?", a: "Jalur sepanjang ± 3 km dengan tanjakan sedang, ditempuh 1,5–2 jam. Cukup untuk pemula yang sehat." },
      { q: "Apakah blue fire pasti terlihat?", a: "Tergantung cuaca dan izin pengelola. Jika jalur ke blue fire ditutup, peserta tetap menikmati sunrise di bibir kawah." },
    ],
    relatedPosts: ["persiapan-open-trip-bromo-sunrise"],
    imageLabel: "Foto: danau kawah Ijen berwarna toska saat pagi",
  },
];

export function getTrip(slug: string): Trip | undefined {
  return trips.find((t) => t.slug === slug);
}
