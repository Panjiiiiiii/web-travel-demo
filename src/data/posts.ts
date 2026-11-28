/**
 * Blog articles (Indonesian). Content is original demo copy.
 * Body is stored as simple blocks so it renders fully on the server.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type Post = {
  slug: string;
  title: string; // H1 / article headline
  seoTitle: string; // <= 33 chars (brand suffix is appended)
  description: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  author: string;
  readingMinutes: number;
  imageLabel: string;
  relatedRoutes: string[];
  relatedTrips: string[];
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "tips-travel-malang-pacitan-aman-nyaman",
    title: "Tips Travel Malang–Pacitan Aman dan Nyaman",
    seoTitle: "Tips Travel Malang–Pacitan Aman",
    description:
      "Panduan lengkap naik travel Malang–Pacitan: memilih jadwal, menyiapkan barang, mencegah mabuk perjalanan di jalur Ponorogo, dan etika selama di mobil.",
    excerpt:
      "Perjalanan 6–7 jam lewat jalur pegunungan butuh persiapan. Ini tips praktis supaya perjalanan Malang–Pacitan tetap aman, santai, dan tidak bikin pusing.",
    datePublished: "2026-10-05",
    dateModified: "2026-11-20",
    author: "Tim Maju Jaya",
    readingMinutes: 4,
    imageLabel: "Foto: penumpang menikmati perjalanan di dalam mobil travel",
    relatedRoutes: ["malang-pacitan", "malang-madiun"],
    relatedTrips: ["pantai-pacitan-2h1m"],
    body: [
      {
        type: "p",
        text: "Pacitan dikenal dengan pantai-pantai karangnya yang cantik, tetapi perjalanan dari Malang ke sana tidak bisa dibilang singkat. Jaraknya sekitar 250 kilometer dan biasanya ditempuh 6 sampai 7 jam. Bagian terakhir perjalanan melewati jalur pegunungan antara Ponorogo dan Pacitan yang berkelok-kelok. Kabar baiknya, dengan sedikit persiapan perjalanan panjang ini bisa terasa santai. Berikut tips yang kami kumpulkan dari pengalaman sopir dan penumpang kami selama bertahun-tahun.",
      },
      { type: "h2", text: "1. Pilih jadwal keberangkatan yang sesuai" },
      {
        type: "p",
        text: "Travel Malang–Pacitan umumnya tersedia pada pagi dan malam hari. Jadwal pagi cocok jika Anda ingin menikmati pemandangan dan tiba di Pacitan sore hari, sehingga masih ada waktu beristirahat sebelum malam. Jadwal malam cocok bagi yang ingin menghemat waktu: Anda bisa tidur sepanjang jalan dan tiba di rumah keesokan paginya. Jika Anda mudah mabuk perjalanan, jadwal malam sering terasa lebih ringan karena tubuh cenderung beristirahat.",
      },
      { type: "h2", text: "2. Pesan kursi lebih awal dan berikan alamat yang jelas" },
      {
        type: "p",
        text: "Menjelang akhir pekan panjang dan libur sekolah, kursi cepat penuh. Pesan minimal satu hari sebelumnya. Saat memesan, tuliskan alamat jemput selengkap mungkin, termasuk patokan seperti nama masjid, minimarket, atau warna pagar. Kirim juga lokasi dari Google Maps lewat WhatsApp. Informasi yang jelas membuat sopir tidak perlu berputar-putar, sehingga jadwal seluruh penumpang tetap tepat waktu.",
      },
      { type: "h2", text: "3. Cegah mabuk perjalanan di jalur pegunungan" },
      {
        type: "p",
        text: "Jalur Ponorogo–Pacitan memiliki banyak tikungan dan tanjakan. Bagi sebagian orang, kondisi ini memicu pusing dan mual. Beberapa langkah sederhana berikut cukup membantu:",
      },
      {
        type: "ul",
        items: [
          "Makan ringan satu jam sebelum berangkat. Hindari perut kosong maupun terlalu kenyang.",
          "Minta duduk di baris depan atau baris kedua karena guncangan di bagian belakang lebih terasa.",
          "Kurangi bermain ponsel saat jalan berkelok. Arahkan pandangan ke depan, ke arah jalan.",
          "Siapkan obat antimabuk, permen jahe, atau minyak angin sesuai kebiasaan Anda.",
          "Buka sedikit jendela saat berhenti agar sirkulasi udara lebih segar.",
        ],
      },
      { type: "h2", text: "4. Bawa barang secukupnya" },
      {
        type: "p",
        text: "Setiap penumpang biasanya mendapat jatah satu koper sedang dan satu tas kecil. Simpan barang penting seperti dompet, ponsel, pengisi daya, obat, dan air minum di tas kecil yang Anda pangku. Barang besar ditaruh di bagasi sejak awal agar tidak perlu dibongkar di tengah jalan. Jika membawa oleh-oleh dalam jumlah banyak atau barang rapuh, beri tahu admin ketika memesan supaya tempatnya bisa disiapkan.",
      },
      { type: "h2", text: "5. Jaga kenyamanan bersama di dalam mobil" },
      {
        type: "p",
        text: "Travel reguler adalah kendaraan bersama, jadi kenyamanan setiap penumpang saling bergantung. Gunakan earphone saat menonton video atau menelepon, hindari makanan berbau tajam, dan jangan merokok di dalam mobil. Jika butuh berhenti ke toilet, sampaikan kepada sopir dengan sopan. Sopir kami biasanya berhenti satu kali untuk makan dan istirahat di tengah perjalanan.",
      },
      { type: "h2", text: "6. Simpan kontak sopir dan admin" },
      {
        type: "p",
        text: "Setelah pesanan dikonfirmasi, Anda akan menerima nama dan nomor sopir. Simpan nomor tersebut dan aktifkan WhatsApp agar mudah dihubungi saat penjemputan. Jika ada perubahan, misalnya titik jemput pindah atau Anda terlambat beberapa menit, segera kabari admin. Komunikasi yang cepat adalah kunci perjalanan yang lancar.",
      },
      { type: "h2", text: "Kesimpulan" },
      {
        type: "p",
        text: "Perjalanan Malang–Pacitan akan terasa jauh lebih ringan jika Anda memilih jadwal yang tepat, memesan lebih awal, menyiapkan diri untuk jalan berkelok, dan membawa barang secukupnya. Setibanya di Pacitan, Anda bisa langsung menikmati Pantai Klayar, Goa Gong, atau sekadar beristirahat di rumah keluarga dengan badan yang tetap segar.",
      },
    ],
  },
  {
    slug: "panduan-sewa-mobil-carter-rombongan-malang",
    title: "Panduan Sewa Mobil Carter untuk Rombongan dari Malang",
    seoTitle: "Panduan Carter Mobil Rombongan",
    description:
      "Cara memilih mobil carter yang pas untuk rombongan dari Malang: Innova, Hiace, atau Elf, cara menghitung biaya, dan hal yang perlu disepakati sebelum berangkat.",
    excerpt:
      "Innova, Hiace, atau Elf? Panduan memilih mobil carter sesuai jumlah peserta, menghitung biaya total, dan menyusun rencana perjalanan rombongan.",
    datePublished: "2026-10-19",
    dateModified: "2026-11-18",
    author: "Tim Maju Jaya",
    readingMinutes: 4,
    imageLabel: "Foto: rombongan keluarga bersiap naik mobil Hiace",
    relatedRoutes: ["malang-blitar", "malang-banyuwangi"],
    relatedTrips: [],
    body: [
      {
        type: "p",
        text: "Bepergian bersama rombongan, entah keluarga besar, teman kantor, atau jamaah pengajian, jauh lebih praktis dengan mobil carter. Semua peserta berangkat dari titik yang sama, jadwal bisa diatur sendiri, dan tidak perlu menunggu penumpang lain. Supaya hasilnya maksimal, ada beberapa hal yang perlu Anda pertimbangkan sebelum menghubungi penyedia sewa mobil.",
      },
      { type: "h2", text: "Tentukan jumlah peserta dan barang bawaan" },
      {
        type: "p",
        text: "Langkah pertama adalah menghitung jumlah peserta secara pasti, termasuk anak-anak. Setiap orang sebaiknya mendapat kursi sendiri demi keamanan. Setelah itu, perkirakan barang bawaan. Perjalanan wisata sehari biasanya hanya membawa tas kecil, sementara perjalanan menginap membutuhkan koper. Jumlah koper sering menjadi alasan rombongan memilih mobil yang satu tingkat lebih besar.",
      },
      { type: "h2", text: "Pilih jenis mobil yang sesuai" },
      {
        type: "ul",
        items: [
          "Toyota Innova Reborn (6 kursi): nyaman untuk keluarga kecil, perjalanan dinas, dan antar-jemput bandara. Kabinnya senyap dan kursinya empuk.",
          "Toyota Hiace Commuter (14 kursi): pilihan paling populer untuk rombongan menengah. Kabinnya lega, AC merata, dan bagasinya luas.",
          "Isuzu Elf Long (19 kursi): cocok untuk study tour, gathering komunitas, atau rombongan ziarah yang pesertanya banyak.",
        ],
      },
      {
        type: "p",
        text: "Jika jumlah peserta berada di antara dua kapasitas, misalnya 15 orang, pertimbangkan satu Elf Long dibanding dua mobil kecil. Biayanya umumnya lebih hemat dan seluruh rombongan tetap berada dalam satu kendaraan.",
      },
      { type: "h2", text: "Pahami komponen biaya" },
      {
        type: "p",
        text: "Harga sewa carter biasanya dihitung per hari dengan durasi pemakaian sekitar 12 jam. Pastikan Anda bertanya apa saja yang sudah termasuk. Umumnya harga sudah mencakup mobil, sopir, dan bahan bakar untuk rute yang disepakati. Sementara itu, tiket tol, parkir, tiket masuk wisata, serta makan dan penginapan sopir untuk perjalanan menginap sering dihitung terpisah. Dengan mengetahui rinciannya sejak awal, Anda bisa membagi biaya per orang dengan adil dan menghindari kejutan di akhir perjalanan.",
      },
      { type: "h3", text: "Contoh perhitungan sederhana" },
      {
        type: "p",
        text: "Misalnya rombongan 12 orang menyewa Hiace selama satu hari ke Blitar. Harga sewa Rp 1.400.000 ditambah perkiraan tol dan parkir sekitar Rp 200.000, sehingga total Rp 1.600.000. Jika dibagi rata, setiap peserta cukup membayar sekitar Rp 133.000, lebih hemat dibanding membeli tiket satu per satu, dan rombongan bisa mampir ke beberapa tempat sekaligus.",
      },
      { type: "h2", text: "Susun rencana perjalanan yang realistis" },
      {
        type: "p",
        text: "Buat daftar tempat yang ingin dikunjungi beserta perkiraan waktu di setiap lokasi. Sampaikan daftar ini kepada admin agar sopir bisa memberi masukan tentang urutan rute yang paling efisien dan jam berangkat yang ideal. Hindari memasukkan terlalu banyak destinasi dalam sehari. Rombongan besar membutuhkan waktu lebih lama untuk naik-turun kendaraan, ke toilet, dan makan.",
      },
      { type: "h2", text: "Hal yang perlu disepakati sebelum berangkat" },
      {
        type: "ol",
        items: [
          "Jam dan alamat penjemputan, serta nomor kontak koordinator rombongan.",
          "Rute dan daftar tujuan, termasuk rencana menginap bila ada.",
          "Rincian biaya yang sudah dan belum termasuk.",
          "Ketentuan uang muka, pelunasan, dan pembatalan.",
          "Biaya tambahan jika pemakaian melewati 12 jam.",
        ],
      },
      {
        type: "p",
        text: "Dengan persiapan ini, perjalanan rombongan Anda dari Malang akan lebih tertib, hemat, dan menyenangkan. Peserta bisa fokus menikmati kebersamaan, sementara urusan jalan diserahkan kepada sopir yang sudah berpengalaman.",
      },
    ],
  },
  {
    slug: "persiapan-open-trip-bromo-sunrise",
    title: "Persiapan Ikut Open Trip Bromo Sunrise dari Malang",
    seoTitle: "Persiapan Open Trip Bromo Sunrise",
    description:
      "Checklist ikut open trip Bromo sunrise dari Malang: pakaian untuk suhu dingin, jadwal dini hari, kondisi fisik, kamera, serta etika menjaga kawasan Bromo.",
    excerpt:
      "Berangkat tengah malam, suhu di bawah 10°C, dan lautan pasir berdebu. Ini checklist lengkap agar pengalaman sunrise Bromo Anda maksimal.",
    datePublished: "2026-11-02",
    dateModified: "2026-11-25",
    author: "Tim Maju Jaya",
    readingMinutes: 4,
    imageLabel: "Foto: wisatawan menunggu matahari terbit di Bromo",
    relatedRoutes: ["malang-banyuwangi", "malang-pacitan"],
    relatedTrips: ["bromo-sunrise-1-hari", "kawah-ijen-banyuwangi-2h1m"],
    body: [
      {
        type: "p",
        text: "Melihat matahari terbit dari Penanjakan dengan latar Gunung Bromo dan Semeru adalah pengalaman yang sulit dilupakan. Malang adalah salah satu kota terdekat untuk memulai perjalanan ini, sehingga open trip Bromo sunrise dari Malang selalu diminati. Namun, perjalanan dimulai tengah malam dan suhu di atas bisa sangat dingin. Persiapan yang tepat akan membuat pengalaman Anda jauh lebih nyaman.",
      },
      { type: "h2", text: "Pahami jadwal perjalanan" },
      {
        type: "p",
        text: "Open trip Bromo sunrise biasanya berangkat dari Malang sekitar pukul 00.30 dini hari. Peserta kemudian pindah ke jeep 4x4 di kawasan Tumpang atau Gubugklakah, lalu naik ke Penanjakan untuk menunggu matahari terbit sekitar pukul 05.00. Setelah itu rombongan turun ke lautan pasir menuju kawah, Pura Luhur Poten, Pasir Berbisik, dan Bukit Teletubbies. Siang hari Anda sudah kembali di Malang. Usahakan tidur lebih awal pada sore atau malam sebelumnya agar tubuh tetap bugar.",
      },
      { type: "h2", text: "Pakaian untuk suhu dingin" },
      {
        type: "p",
        text: "Di bulan Desember, suhu dini hari di Penanjakan bisa turun hingga 5–10°C, ditambah angin yang cukup kencang. Gunakan pakaian berlapis agar mudah dilepas ketika matahari mulai naik.",
      },
      {
        type: "ul",
        items: [
          "Kaos berbahan nyaman sebagai lapisan dalam, lalu sweater atau fleece.",
          "Jaket tebal yang menahan angin. Jika tidak punya, jaket bisa disewa di lokasi.",
          "Kupluk, sarung tangan, dan kaos kaki tebal.",
          "Celana panjang yang nyaman untuk berjalan, bukan celana pendek.",
          "Sepatu tertutup dengan sol tidak licin untuk berjalan di pasir dan menaiki tangga kawah.",
        ],
      },
      { type: "h2", text: "Barang yang wajib dibawa" },
      {
        type: "p",
        text: "Selain pakaian, siapkan masker atau buff untuk melindungi hidung dari debu pasir, kacamata untuk melindungi mata, serta senter kecil karena perjalanan ke titik sunrise masih gelap. Bawa air minum dan camilan secukupnya. Jangan lupa power bank, karena suhu dingin membuat baterai ponsel lebih cepat habis.",
      },
      { type: "h2", text: "Perhatikan kondisi fisik" },
      {
        type: "p",
        text: "Untuk mencapai bibir kawah Bromo, Anda perlu berjalan di lautan pasir lalu menaiki sekitar 250 anak tangga. Bagi yang tidak kuat berjalan jauh, tersedia jasa kuda di area kawah dengan biaya tambahan. Jika memiliki riwayat asma, darah tinggi, atau penyakit jantung, konsultasikan dulu dengan dokter dan bawa obat pribadi. Beri tahu pemandu tentang kondisi Anda agar ia bisa memberi perhatian lebih.",
      },
      { type: "h2", text: "Tips mendapatkan foto terbaik" },
      {
        type: "p",
        text: "Datanglah lebih awal ke Penanjakan agar mendapat posisi di depan. Matikan lampu kilat saat memotret pemandangan, dan gunakan mode malam atau tripod kecil untuk hasil yang lebih tajam. Setelah matahari naik, cahaya di lautan pasir dan Bukit Teletubbies sangat bagus untuk foto bersama rombongan.",
      },
      { type: "h2", text: "Jaga kelestarian kawasan Bromo" },
      {
        type: "p",
        text: "Bromo adalah kawasan taman nasional sekaligus tempat suci bagi masyarakat Tengger. Bawa kembali sampah Anda, jangan mencoret batu atau pagar, dan hormati area Pura Luhur Poten. Dengan menjaga sikap, kita ikut memastikan keindahan Bromo tetap bisa dinikmati generasi berikutnya.",
      },
      {
        type: "p",
        text: "Dengan persiapan pakaian, perlengkapan, dan kondisi fisik yang baik, perjalanan sunrise Bromo dari Malang akan menjadi pengalaman yang menyenangkan dan aman bagi seluruh peserta.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function countWords(post: Post): number {
  const text = post.body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}
