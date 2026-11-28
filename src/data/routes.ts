/**
 * Regular intercity routes (shared door-to-door shuttle).
 * DUMMY: departure times, durations and pickup areas are demo data.
 */

export type Faq = { q: string; a: string };

export type Route = {
  slug: string;
  from: string;
  to: string;
  /** Short SEO title, without the brand suffix (keep <= 33 chars). */
  seoTitle: string;
  seoDescription: string;
  pricePerPerson: number;
  distanceKm: number;
  duration: string;
  departures: string[];
  vehicle: string;
  pickupInfo: string;
  dropoffInfo: string;
  intro: string;
  highlights: string[];
  faqs: Faq[];
  relatedPosts: string[];
  imageLabel: string;
};

export const routes: Route[] = [
  {
    slug: "malang-blitar",
    from: "Malang",
    to: "Blitar",
    seoTitle: "Travel Malang ke Blitar",
    seoDescription:
      "Travel Malang–Blitar door to door Rp 150.000/orang. Berangkat 4x sehari, jemput di rumah, sekitar 2,5–3 jam. Pesan kursi lewat WhatsApp.",
    pricePerPerson: 150000,
    distanceKm: 80,
    duration: "± 2,5–3 jam",
    departures: ["06.00", "09.00", "13.00", "17.00"],
    vehicle: "Toyota Hiace Commuter / Innova Reborn",
    pickupInfo:
      "Penjemputan di seluruh Kota Malang, Kota Batu, dan sebagian Kabupaten Malang (Singosari, Lawang, Kepanjen). Sopir menghubungi Anda 30–60 menit sebelum jam berangkat.",
    dropoffInfo:
      "Diantar sampai alamat tujuan di Kota Blitar, Kabupaten Blitar (Kanigoro, Wlingi, Srengat), hingga perbatasan Tulungagung.",
    intro:
      "Rute Malang–Blitar adalah rute terpendek kami dan paling sering dipakai untuk pulang kampung, kunjungan keluarga, maupun ziarah ke Makam Bung Karno. Perjalanan melewati Kepanjen dan Karangkates dengan pemandangan bendungan yang hijau.",
    highlights: [
      "Lewat jalur Kepanjen – Karangkates – Kesamben",
      "Bisa titip barang atau paket kecil",
      "Cocok untuk perjalanan pulang-pergi di hari yang sama",
    ],
    faqs: [
      {
        q: "Berapa lama perjalanan travel Malang ke Blitar?",
        a: "Rata-rata 2,5 sampai 3 jam, tergantung jumlah titik jemput dan kondisi lalu lintas di Kepanjen.",
      },
      {
        q: "Apakah bisa dijemput di Kota Batu?",
        a: "Bisa. Kota Batu termasuk area jemput tanpa biaya tambahan. Mohon pesan minimal 3 jam sebelum keberangkatan.",
      },
      {
        q: "Apakah tersedia travel dari Blitar ke Malang?",
        a: "Tersedia. Arah sebaliknya (Blitar–Malang) memiliki jadwal dan harga yang sama. Sebutkan arah perjalanan saat memesan.",
      },
      {
        q: "Berapa batas bagasi per penumpang?",
        a: "Satu koper ukuran sedang (maksimal 20 kg) dan satu tas kecil. Barang lebih dari itu dapat dikenakan biaya bagasi.",
      },
    ],
    relatedPosts: ["tips-travel-malang-pacitan-aman-nyaman", "panduan-sewa-mobil-carter-rombongan-malang"],
    imageLabel: "Foto: mobil travel melintas di Bendungan Karangkates",
  },
  {
    slug: "malang-madiun",
    from: "Malang",
    to: "Madiun",
    seoTitle: "Travel Malang ke Madiun",
    seoDescription:
      "Travel Malang–Madiun via tol Rp 200.000/orang. Jemput dan antar sampai rumah, perjalanan sekitar 4–5 jam, 3 jadwal per hari. Pesan via WhatsApp.",
    pricePerPerson: 200000,
    distanceKm: 190,
    duration: "± 4–5 jam (via tol)",
    departures: ["07.00", "13.00", "19.00"],
    vehicle: "Toyota Hiace Commuter",
    pickupInfo:
      "Penjemputan di Kota Malang, Kota Batu, Singosari, dan Lawang. Untuk alamat di luar area tersebut, silakan konfirmasi terlebih dahulu lewat WhatsApp.",
    dropoffInfo:
      "Diantar sampai alamat di Kota Madiun, Kabupaten Madiun (Caruban, Mejayan), dan Kota Magetan dengan tambahan biaya kecil.",
    intro:
      "Rute Malang–Madiun memanfaatkan tol Trans Jawa sehingga perjalanan lebih cepat dan nyaman. Banyak dipakai mahasiswa, pekerja, dan keluarga yang ingin pulang ke wilayah Mataraman tanpa repot berganti bus.",
    highlights: [
      "Lewat tol Malang–Pandaan dan Trans Jawa",
      "Istirahat sekali di rest area",
      "Jadwal malam untuk yang pulang kerja",
    ],
    faqs: [
      {
        q: "Apakah travel Malang–Madiun lewat jalan tol?",
        a: "Ya. Armada kami menggunakan tol Malang–Pandaan lalu Trans Jawa. Biaya tol sudah termasuk dalam harga tiket.",
      },
      {
        q: "Berapa kali berhenti selama perjalanan?",
        a: "Biasanya satu kali di rest area selama 15–20 menit untuk toilet dan membeli makanan.",
      },
      {
        q: "Apakah bisa diantar sampai Magetan atau Ngawi?",
        a: "Magetan bisa dengan tambahan biaya mulai Rp 25.000. Untuk Ngawi, hubungi admin karena tergantung jadwal dan jumlah penumpang.",
      },
    ],
    relatedPosts: ["tips-travel-malang-pacitan-aman-nyaman", "panduan-sewa-mobil-carter-rombongan-malang"],
    imageLabel: "Foto: mobil travel di jalan tol Trans Jawa",
  },
  {
    slug: "malang-pacitan",
    from: "Malang",
    to: "Pacitan",
    seoTitle: "Travel Malang ke Pacitan",
    seoDescription:
      "Travel Malang–Pacitan door to door Rp 250.000/orang. Sekitar 6–7 jam, berangkat pagi dan malam, sopir hafal jalur Ponorogo. Pesan kursi via WhatsApp.",
    pricePerPerson: 250000,
    distanceKm: 250,
    duration: "± 6–7 jam",
    departures: ["06.00", "18.00"],
    vehicle: "Toyota Hiace Commuter",
    pickupInfo:
      "Penjemputan di Kota Malang, Kota Batu, dan Kepanjen. Jadwal pagi mulai menjemput pukul 05.00, jadwal malam mulai pukul 17.00.",
    dropoffInfo:
      "Diantar sampai alamat di Kota Pacitan dan kecamatan sekitarnya (Arjosari, Kebonagung, Tulakan). Untuk Donorojo dan Punung, konfirmasi dahulu.",
    intro:
      "Rute Malang–Pacitan melewati Ponorogo dengan jalan pegunungan yang berkelok. Sopir kami sudah terbiasa dengan jalur ini, sehingga perjalanan tetap halus dan aman bahkan di malam hari.",
    highlights: [
      "Sopir berpengalaman di jalur pegunungan Ponorogo–Pacitan",
      "Berhenti untuk makan satu kali",
      "Jadwal malam, tiba di Pacitan pagi hari",
    ],
    faqs: [
      {
        q: "Lewat mana travel Malang ke Pacitan?",
        a: "Umumnya lewat tol menuju Madiun, lalu Ponorogo dan Pacitan. Rute bisa menyesuaikan kondisi jalan dan cuaca.",
      },
      {
        q: "Apakah jalurnya aman untuk yang mudah mabuk perjalanan?",
        a: "Jalur Ponorogo–Pacitan cukup berkelok. Kami sarankan duduk di baris depan, makan ringan sebelum berangkat, dan membawa obat antimabuk.",
      },
      {
        q: "Apakah ada travel Pacitan–Malang untuk kembali?",
        a: "Ada. Jadwal kembali dari Pacitan pukul 07.00 dan 19.00 dengan harga yang sama.",
      },
    ],
    relatedPosts: ["tips-travel-malang-pacitan-aman-nyaman", "persiapan-open-trip-bromo-sunrise"],
    imageLabel: "Foto: jalan berkelok di pegunungan menuju Pacitan",
  },
  {
    slug: "malang-banyuwangi",
    from: "Malang",
    to: "Banyuwangi",
    seoTitle: "Travel Malang ke Banyuwangi",
    seoDescription:
      "Travel Malang–Banyuwangi Rp 300.000/orang, door to door sampai Ketapang. Sekitar 7–8 jam lewat jalur pantai utara, 2 jadwal per hari. Pesan via WhatsApp.",
    pricePerPerson: 300000,
    distanceKm: 300,
    duration: "± 7–8 jam",
    departures: ["07.00", "19.00"],
    vehicle: "Toyota Hiace Commuter",
    pickupInfo:
      "Penjemputan di Kota Malang, Kota Batu, Lawang, dan Singosari. Penumpang dari Pasuruan atau Probolinggo bisa naik di titik temu yang disepakati.",
    dropoffInfo:
      "Diantar sampai alamat di Kota Banyuwangi, Genteng, Rogojampi, hingga Pelabuhan Ketapang untuk lanjut ke Bali.",
    intro:
      "Rute Malang–Banyuwangi cocok untuk Anda yang akan menyeberang ke Bali, berwisata ke Kawah Ijen, atau pulang ke ujung timur Jawa. Perjalanan melewati Pasuruan, Probolinggo, dan Situbondo dengan pemandangan pantai di sisi kiri.",
    highlights: [
      "Bisa diantar ke Pelabuhan Ketapang",
      "Jadwal malam tiba pagi, pas untuk naik ke Kawah Ijen",
      "Berhenti makan di Situbondo",
    ],
    faqs: [
      {
        q: "Apakah travel bisa langsung ke Pelabuhan Ketapang?",
        a: "Bisa, tanpa biaya tambahan. Kami sarankan memilih jadwal pagi bila ingin menyeberang ke Bali pada sore hari.",
      },
      {
        q: "Apakah bisa dijemput di Pasuruan atau Probolinggo?",
        a: "Bisa di titik temu di jalur utama. Harga menyesuaikan jarak, silakan tanyakan ke admin melalui WhatsApp.",
      },
      {
        q: "Bagaimana kalau ingin sekalian ke Kawah Ijen?",
        a: "Ambil jadwal malam lalu lanjut tur Ijen, atau ikut open trip Kawah Ijen & Banyuwangi kami yang sudah termasuk transport dan pemandu.",
      },
    ],
    relatedPosts: ["persiapan-open-trip-bromo-sunrise", "tips-travel-malang-pacitan-aman-nyaman"],
    imageLabel: "Foto: mobil travel di jalur pantai utara Situbondo",
  },
];

export function getRoute(slug: string): Route | undefined {
  return routes.find((r) => r.slug === slug);
}

export function routeName(r: Route): string {
  return `${r.from}–${r.to}`;
}
