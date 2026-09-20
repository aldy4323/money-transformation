export const productConfig = {
  name: "Money Transformation Companion",
  status: "Konsep produk • Preview pilot",
  form: {
    mode: "demo" as "demo" | "live",
    endpoint: "",
  },
  policyLinks: [] as Array<{ label: string; href: string }>,
} as const;

export const simulationData = {
  focus: "Membangun kebiasaan meninjau keputusan uang",
  activity: "Catat satu keputusan uang dan alasan di baliknya",
  progress: 8,
  duration: 30,
  status: "Fokus telah dikonfirmasi",
  scenario:
    "Pengguna simulasi ingin membangun kebiasaan meninjau keputusan uang. Keputusan kecil jarang dicatat dan sering baru disadari saat evaluasi akhir bulan.",
} as const;

export const faqItems = [
  {
    question: "Apakah ini aplikasi ramalan kekayaan?",
    answer:
      "Bukan. Chart diposisikan sebagai bahan refleksi interpretatif, bukan alat yang terbukti secara ilmiah memprediksi kekayaan atau masa depan. Fokus produk adalah membantu Anda meninjau konteks, menguji kesesuaian insight, dan menyusun tindakan yang dapat dijalankan.",
  },
  {
    question: "Apakah aplikasi membuat empat chart secara otomatis?",
    answer:
      "Belum pada MVP. Anda menyiapkan chart BaZi, Vedic Astrology, Western Astrology, dan Zi Wei Dou Shu melalui layanan lain, lalu mengunggahnya saat onboarding. Kalkulator chart internal belum termasuk versi awal.",
  },
  {
    question: "Bagaimana jika hasil pembacaan tidak sesuai?",
    answer:
      "Anda dirancang dapat mengoreksi fakta, menolak interpretasi, atau meminta penggalian lebih lanjut. Usulan AI tidak harus diterima, dan perbedaan perlu tetap terlihat agar dapat ditinjau.",
  },
  {
    question: "Apakah 30 hari menjamin perubahan finansial?",
    answer:
      "Tidak. Tiga puluh hari adalah durasi pendampingan yang direncanakan untuk menjalankan dan mengevaluasi rencana tindakan, bukan tenggat keberhasilan atau jaminan hasil tertentu.",
  },
  {
    question: "Apakah ini terapi atau konsultasi investasi?",
    answer:
      "Bukan. AI mendampingi refleksi dan perencanaan. Produk tidak memberikan diagnosis, terapi, nasihat investasi personal, atau pengganti layanan profesional.",
  },
  {
    question: "Apakah saya harus mengikuti Money Transformation terlebih dahulu?",
    answer:
      "Pilot dirancang untuk orang yang sudah mengikuti atau memahami konteks Money Transformation. Kelayakan dan akses peserta akan dikonfirmasi secara terpisah sebelum pilot dimulai.",
  },
  {
    question: "Siapa yang dapat melihat data saya?",
    answer:
      "Pengaturan akses, persetujuan, serta pihak yang dapat melihat chart, jawaban, dan ringkasan akan dijelaskan sebelum onboarding. Kebijakan final dan masa simpan data masih perlu ditetapkan sebelum pilot.",
  },
  {
    question: "Berapa biayanya dan kapan tersedia?",
    answer:
      "Harga dan jadwal belum diumumkan. Anda dapat menyatakan minat untuk memperoleh informasi berikutnya, tetapi pendaftaran minat bukan pembelian atau jaminan memperoleh akses.",
  },
  {
    question: "Apakah ini produk resmi Denny Santoso atau BrainBoost?",
    answer:
      "Belum. Ini masih konsep prototype milik Aldi Wonk Aksan menuju pilot. Denny Santoso dan BrainBoost merupakan calon mitra; halaman ini tidak menyatakan afiliasi atau kerja sama resmi.",
  },
] as const;