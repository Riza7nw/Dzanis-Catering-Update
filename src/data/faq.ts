/** Pertanyaan umum (FAQ) seputar layanan katering lokal Majalengka & Ciayumajakuning. */
export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "Berapa minimal pesanan?",
    answer:
      "Minimal 20 box untuk hari kerja (Senin–Jumat) dan 40 box untuk akhir pekan (Sabtu–Minggu), dengan batas maksimal pemesanan via web 500 box. Berlaku untuk nasi kotak maupun snack box. Untuk layanan prasmanan acara minimal 50 pax, dan pesanan skala besar di atas 500 box dapat dikonsultasikan langsung via WhatsApp.",
  },
  {
    question: "Berapa hari sebelum acara harus pesan?",
    answer:
      "Idealnya H-3 sebelum hari acara. Untuk pesanan di atas 200 box atau paket prasmanan besar, sebaiknya H-7 supaya bahan segar dan tim dapur bisa disiapkan optimal.",
  },
  {
    question: "Area pengantarannya ke mana saja di Majalengka dan Ciayumajakuning?",
    answer:
      "Dapur utama kami berlokasi di Kabupaten Majalengka (melayani Majalengka Kota, Cigasong, Kadipaten, Jatiwangi, Kertajati/BIJB, Panyingkiran, Maja, Rajagaluh, Sumberjaya, hingga Talaga), serta mengantar ke seluruh Ciayumajakuning: Kota & Kabupaten Cirebon, Indramayu, dan Kuningan mulai pukul 06.00 WIB. Ongkos antar menyesuaikan jarak lokasi.",
  },
  {
    question: "Bagaimana cara pembayarannya?",
    answer:
      "DP 25% saat pesanan dikonfirmasi, dan sisa pelunasan dibayarkan saat pesanan sampai di tempat pengantaran (tunai atau transfer bank).",
  },
  {
    question: "Apakah Dzanis Catering Majalengka sudah bersertifikat Halal resmi dan SLHS Dinkes?",
    answer:
      "Ya, seluruh produksi dapur Dzanis Catering telah mengantongi Sertifikat Halal resmi BPJPH Kementerian Agama RI serta Sertifikat Laik Higiene Sanitasi (SLHS) Jasaboga dari Dinas Kesehatan Kabupaten Majalengka. Dokumen asli dapat diperiksa pada halaman Sertifikat Resmi.",
  },
  {
    question: "Apakah melayani pesanan katering kantor, pabrik, dan instansi pemerintah dengan SPK & faktur pajak?",
    answer:
      "Ya, kami terdaftar resmi dengan NIB OSS-RBA (KBLI 56210 Jasa Boga) dan NPWP aktif. Kami siap melengkapi dokumen administrasi pengadaan seperti Kwitansi Resmi bermeterai, Surat Pesanan Kerja (SPK), Berita Acara Serah Terima (BAST), serta Faktur Pajak untuk instansi dinas, BUMN, sekolah, maupun perusahaan swasta.",
  },
  {
    question: "Selain nasi kotak, apakah tersedia layanan prasmanan, nasi tumpeng, dan katering harian?",
    answer:
      "Tersedia lengkap. Selain paket nasi kotak mulai Rp20.000 dan snack box custom, kami melayani prasmanan kantor & resepsi pernikahan mulai Rp45.000/porsi (lengkap dengan chafing dish, piring keramik, dan waiter), nasi tumpeng kuning tampah hias, bancakan liwetan Sunda, hingga kontrak katering makan harian karyawan.",
  },
];
