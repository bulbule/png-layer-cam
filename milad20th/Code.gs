// Kirim hasil ACC ke Gmail pemilik script ini.
// Pasang: script.google.com > Proyek baru > tempel semua > Deploy > New deployment > Web app
// Execute as: Me | Who has access: Anyone > Deploy > salin URL yang berakhiran /exec
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (!Array.isArray(d.hasil) || !d.hasil.length || d.hasil.length > 100) throw new Error("Data kosong");
    const potong = function (s, n) { return String(s || "").slice(0, n); };
    const revisi = d.hasil.filter(function (h) { return h.status === "Revisi"; }).length;
    const acc = d.hasil.filter(function (h) { return h.status === "ACC"; }).length;

    const isi = d.hasil.map(function (h, i) {
      return (i + 1) + ". " + potong(h.judul, 150) + " (versi " + potong(h.versi, 5) + ")\n" +
        "   Status : " + potong(h.status, 20) + (h.pilih ? " (" + potong(h.pilih, 100) + ")" : "") + "\n" +
        "   Notes  : " + (potong(h.notes, 3000) || "-");
    }).join("\n\n");

    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      subject: "Desain Milad 20th: " + acc + " ACC, " + revisi + " Revisi",
      body: "Waktu: " + Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm") + " WIB\n\n" +
        isi + "\n\nCatatan umum: " + (potong(d.umum, 3000) || "-")
    });
    return balas({ ok: true });
  } catch (err) {
    return balas({ ok: false, pesan: String(err.message || err) });
  }
}

function balas(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Jalankan sekali dari editor untuk memberi izin kirim email dan mengetes.
function tes() {
  Logger.log(doPost({ postData: { contents: JSON.stringify({
    hasil: [{ judul: "Tes", versi: 1, status: "ACC", notes: "Email ini cuma tes" }], umum: ""
  }) } }).getContent());
}
