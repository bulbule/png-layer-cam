// DAFTAR DESAIN YANG DIAJUKAN (urutan mengikuti PDF Milad 19th)
// Tambah item = salin satu blok { ... }, lalu ganti isinya.
// Kalau desain sudah direvisi, ganti filenya dan naikkan "versi" (1 -> 2):
// status ACC/Revisi yang lama otomatis kosong lagi untuk item itu.
// "pilihan" = item punya beberapa desain, bos wajib pilih saat ACC.
// "setengah: true" = gambar tampil dua kolom.

// URL Web App dari Google Apps Script (lihat Code.gs). Kosong = belum bisa kirim ke Gmail.
const URL_KIRIM = "https://script.google.com/macros/s/AKfycbzgJveKBV2nkd9vtiXxqhAenMepFIAUCHft4-1Q9DZodDJ9HmkYQ_j7lMdauGPA1r7e/exec";

const ITEMS = [
  {
    id: "videotron", versi: 1, judul: "Background Videotron", kategori: "D' Prima Hotel Tangerang",
    media: [
      { src: "media/videotron-background.jpg", label: "Desain background" },
      { tipe: "video", src: "media/videotron-d-prima.mp4", sampul: "media/videotron-sampul.jpg", label: "Video mockup di lokasi" }
    ]
  },
  {
    id: "roll-banner", versi: 1, judul: "Roll Banner", kategori: "Ada 2 desain",
    keterangan: "Desain A tanpa logo sertifikasi. Desain B pakai logo KAN, IATA, dan HIMPUH.",
    pilihan: ["Desain A", "Desain B"],
    media: [
      { src: "media/roll-banner-a.jpg", label: "Desain A", setengah: true },
      { src: "media/roll-banner-b.jpg", label: "Desain B", setengah: true },
      { src: "media/roll-banner-mockup-1.jpg", label: "Mockup: A di kiri, B di kanan" },
      { src: "media/roll-banner-mockup-2.jpg", label: "Mockup Desain B di lokasi" }
    ]
  },
  {
    id: "stand-meja", versi: 1, judul: "Stand Banner Atas Meja", kategori: "40 x 25 cm",
    keterangan: "Contoh nomor 1 dan 7. Nomor bus lain mengikuti desain ini.",
    media: [
      { src: "media/stand-meja-1.jpg", label: "Bus 1", setengah: true },
      { src: "media/stand-meja-7.jpg", label: "Bus 7", setengah: true }
    ]
  },
  {
    id: "spanduk-hotel", versi: 1, judul: "Spanduk Selamat Datang Depan Hotel", kategori: "Ada 2 desain",
    pilihan: ["Desain A", "Desain B"],
    media: [
      { src: "media/spanduk-hotel-a.jpg", label: "Desain A (biru)" },
      { src: "media/spanduk-hotel-b.jpg", label: "Desain B (putih)" }
    ]
  },
  {
    id: "spanduk-rombongan", versi: 1, judul: "Spanduk Rombongan", kategori: "1 x 5 m",
    media: [
      { src: "media/spanduk-rombongan-2.jpg", label: "Desain" },
      { src: "media/spanduk-rombongan-mockup.jpg", label: "Mockup" }
    ]
  },
  {
    id: "nomor-bus", versi: 1, judul: "Banner Nomor Bus", kategori: "50 x 50 cm",
    keterangan: "Contoh nomor 5. Nomor bus lain mengikuti desain ini.",
    media: [{ src: "media/nomor-bus-5.jpg", label: "Bus 5" }]
  }
];

// Tampil di bawah daftar. Hapus namanya kalau desainnya sudah masuk ke ITEMS.
const MENYUSUL = ["Bendera tour leader", "ID card jamaah", "Stiker koper", "Stiker paspor"];
