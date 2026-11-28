/** Charter vehicles (car + driver). DUMMY: prices and inclusions are demo data. */

export type Vehicle = {
  slug: string;
  name: string;
  seats: number;
  pricePerDay: number;
  bestFor: string;
  features: string[];
  imageLabel: string;
};

export const vehicles: Vehicle[] = [
  {
    slug: "innova-reborn",
    name: "Toyota Innova Reborn",
    seats: 6,
    pricePerDay: 900000,
    bestFor: "Keluarga kecil, perjalanan dinas, antar-jemput bandara",
    features: ["AC dingin dan kabin senyap", "Kursi captain seat baris kedua", "Bagasi untuk 3–4 koper"],
    imageLabel: "Foto: Toyota Innova Reborn putih",
  },
  {
    slug: "hiace-commuter",
    name: "Toyota Hiace Commuter",
    seats: 14,
    pricePerDay: 1400000,
    bestFor: "Rombongan kantor, ziarah, wisata keluarga besar",
    features: ["Kabin lega dengan AC ducting", "Audio dan port USB", "Bagasi belakang luas"],
    imageLabel: "Foto: Toyota Hiace Commuter terparkir",
  },
  {
    slug: "isuzu-elf-long",
    name: "Isuzu Elf Long",
    seats: 19,
    pricePerDay: 1700000,
    bestFor: "Study tour, rombongan pengajian, gathering komunitas",
    features: ["Kapasitas terbesar di armada kami", "Kursi reclining", "Rak bagasi atas"],
    imageLabel: "Foto: Isuzu Elf Long untuk rombongan",
  },
];

export const charterIncludes = [
  "Mobil dan sopir berpengalaman",
  "Bahan bakar (BBM) untuk pemakaian dalam kota dan rute yang disepakati",
  "Durasi pemakaian 12 jam per hari",
];

export const charterExcludes = [
  "Tiket tol dan parkir",
  "Tiket masuk tempat wisata",
  "Makan dan penginapan sopir untuk perjalanan menginap",
];
