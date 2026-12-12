// SMART VOUCHER - Proyek JavaScript
// Input transaksi menggunakan prompt() sesuai materi proyek.

// Identitas pelanggan
let nama = prompt("Masukkan nama pelanggan:");
let kelas = prompt("Masukkan kelas pelanggan:");
let kode = prompt("Masukkan kode transaksi:");

// Data voucher
let voucher = prompt("Masukkan jenis voucher (1 Jam / 3 Jam / 1 Hari / 7 Hari / 30 Hari):");
let harga = Number(prompt("Masukkan harga voucher (2000 / 5000 / 10000 / 25000 / 75000):"));
let jumlah = Number(prompt("Masukkan jumlah voucher yang dibeli:"));
let pembayaran = Number(prompt("Masukkan uang pembayaran:"));

// Manipulasi string
let namaBersih = nama.trim();
let namaKapital = namaBersih.toUpperCase();
let voucherKecil = voucher.toLowerCase();
let jumlahKarakter = namaBersih.length;
let kodeTransaksi = "SV-" + kode;

// Perhitungan otomatis
let subtotal = harga * jumlah;
let diskon = subtotal * 5 / 100;
let administrasi = 1000;
let total = subtotal - diskon + administrasi;
let kembalian = pembayaran - total;

// Format rupiah
let formatHarga = "Rp" + harga.toLocaleString("id-ID");
let formatSubtotal = "Rp" + subtotal.toLocaleString("id-ID");
let formatDiskon = "Rp" + diskon.toLocaleString("id-ID");
let formatAdministrasi = "Rp" + administrasi.toLocaleString("id-ID");
let formatTotal = "Rp" + total.toLocaleString("id-ID");
let formatPembayaran = "Rp" + pembayaran.toLocaleString("id-ID");
let formatKembalian = "Rp" + kembalian.toLocaleString("id-ID");

// Menampilkan struk pada website
document.getElementById("receipt").innerHTML =
  '<div class="receipt-title">SMART VOUCHER</div>' +
  '<div class="receipt-sub">BUKTI TRANSAKSI PEMBELIAN</div>' +
  '<div class="receipt-row"><span>Nama pelanggan</span><b>' + namaKapital + '</b></div>' +
  '<div class="receipt-row"><span>Kelas</span><b>' + kelas + '</b></div>' +
  '<div class="receipt-row"><span>Kode transaksi</span><b>' + kodeTransaksi + '</b></div>' +
  '<div class="receipt-row"><span>Jenis voucher</span><b>' + voucher + '</b></div>' +
  '<div class="receipt-row"><span>Harga voucher</span><b>' + formatHarga + '</b></div>' +
  '<div class="receipt-row"><span>Jumlah voucher</span><b>' + jumlah + '</b></div>' +
  '<div class="receipt-row"><span>Subtotal</span><b>' + formatSubtotal + '</b></div>' +
  '<div class="receipt-row"><span>Diskon 5%</span><b>' + formatDiskon + '</b></div>' +
  '<div class="receipt-row"><span>Biaya administrasi</span><b>' + formatAdministrasi + '</b></div>' +
  '<div class="receipt-row total"><span>Total pembayaran</span><b>' + formatTotal + '</b></div>' +
  '<div class="receipt-row"><span>Uang pembayaran</span><b>' + formatPembayaran + '</b></div>' +
  '<div class="receipt-row change"><span>Uang kembalian</span><b>' + formatKembalian + '</b></div>' +
  '<div class="receipt-sub" style="margin:16px 0 0">Terima kasih telah berbelanja!</div>';

// Output laporan di console
console.log("===== LAPORAN SMART VOUCHER =====");
console.log("Nama pelanggan:", namaKapital);
console.log("Kelas:", kelas);
console.log("Kode transaksi:", kodeTransaksi);
console.log("Voucher:", voucherKecil);
console.log("Harga:", harga, "| Tipe data:", typeof harga);
console.log("Jumlah:", jumlah, "| Tipe data:", typeof jumlah);
console.log("Nama:", namaBersih, "| Tipe data:", typeof namaBersih);
console.log("Jumlah karakter nama:", jumlahKarakter);
console.log("Subtotal:", subtotal);
console.log("Diskon:", diskon);
console.log("Biaya administrasi:", administrasi);
console.log("Total pembayaran:", total);
console.log("Uang pembayaran:", pembayaran);
console.log("Uang kembalian:", kembalian);
