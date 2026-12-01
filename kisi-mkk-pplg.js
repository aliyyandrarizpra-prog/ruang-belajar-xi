const pplgIndicator = (number, title, detail, level, form = "PG") => ({ number, title, detail, level, form });
window.KISI.pplg = [
  { group: "MKK1 · ERD & EERD", materialTitle: "Perancangan Basis Data: ERD & EERD", items: [
    pplgIndicator(1, "Komponen ERD", "Mengidentifikasi simbol dan fungsi komponen utama dalam perancangan ERD.", "C1 Mengingat & Memahami"),
    pplgIndicator(4, "Jenis attribute EERD", "Mengidentifikasi jenis atribut berdasarkan sifat penyimpanan dan perhitungannya.", "C1 Mengingat & Memahami"),
    pplgIndicator(5, "Weak entity", "Memahami konsep dan ketergantungan weak entity dalam EERD.", "C1 Mengingat & Memahami · Inggris"),
    pplgIndicator(9, "Associative entity", "Menerapkan associative entity untuk menyelesaikan relasi many-to-many.", "C3 Menerapkan"),
    pplgIndicator(13, "Attribute khusus", "Menentukan definisi dan karakteristik berbagai jenis atribut dalam EERD.", "Analisis", "MCMA · pilih 3 jawaban")
  ]},
  { group: "MKK1 · Kunci & Tipe Data", materialTitle: "Struktur Basis Data, Kunci & Tipe Data", items: [
    pplgIndicator(10, "Primary key dan foreign key", "Menganalisis karakteristik dan aturan integritas primary key serta foreign key.", "C4 Analisis", "PG kompleks · kategori"),
    pplgIndicator(12, "Tipe data SQL", "Mengklasifikasikan tipe data dasar SQL dan kecocokannya untuk kolom tabel.", "C4 Analisis", "PG kompleks · kategori")
  ]},
  { group: "MKK1 · DDL & Struktur SQL", materialTitle: "SQL: DDL & Pengelolaan Skema", items: [
    pplgIndicator(2, "Data Definition Language", "Mengidentifikasi definisi dan karakteristik kelompok perintah DDL dalam SQL.", "C1 Mengingat & Memahami"),
    pplgIndicator(3, "Melihat struktur tabel", "Mengingat perintah SQL untuk memeriksa skema dan tipe data kolom pada tabel.", "C1 Mengingat & Memahami"),
    pplgIndicator(7, "Mengubah kolom dengan ALTER TABLE", "Menerapkan ALTER TABLE untuk mengubah kapasitas tipe data tanpa menghapus isi tabel.", "C3 Menerapkan"),
    pplgIndicator(11, "DDL dibandingkan CRUD", "Membandingkan karakteristik, target operasi, dan frekuensi penggunaan DDL dan CRUD.", "C4 Analisis", "PG kompleks · kategori"),
    pplgIndicator(14, "Variasi ALTER TABLE", "Mengevaluasi sintaks dan fungsi variasi ALTER TABLE untuk mengelola kolom.", "Analisis", "MCMA · pilih 3 jawaban")
  ]},
  { group: "MKK1 · DML & CRUD", materialTitle: "SQL: DML & Operasi CRUD", items: [
    pplgIndicator(6, "Perintah CRUD", "Mengidentifikasi perintah SQL sesuai fungsi Create, Read, Update, dan Delete.", "C1 Mengingat & Memahami · Inggris"),
    pplgIndicator(8, "UPDATE dengan WHERE", "Menerapkan UPDATE dan WHERE agar hanya data yang dituju yang berubah.", "C3 Menerapkan"),
    pplgIndicator(15, "Query CRUD dan lanjutan", "Menganalisis perilaku dan hasil eksekusi query manipulasi data SQL.", "Analisis", "MCMA · pilih 3 jawaban")
  ]},
  { group: "MKK4 · Project Android & Konfigurasi", materialTitle: "Lingkungan Project Android & Konfigurasi", items: [
    pplgIndicator(16, "Folder project Android", "Mengidentifikasi fungsi berkas penting pada struktur project Android.", "C1 Mengingat & Memahami"),
    pplgIndicator(19, "Izin internet", "Mengidentifikasi permission INTERNET untuk aplikasi Android yang mengakses jaringan.", "C1 Mengingat & Memahami"),
    pplgIndicator(25, "Minimum SDK dan API level", "Menganalisis dampak pemilihan Minimum SDK pada pengembangan aplikasi Android.", "C4 Analisis", "PG kompleks · kategori")
  ]},
  { group: "MKK4 · Kotlin, State & Logika", materialTitle: "Kotlin, State & Logika Aplikasi", items: [
    pplgIndicator(17, "State lokal Compose", "Mengingat fungsi pengelolaan state reaktif pada Jetpack Compose.", "C1 Mengingat & Memahami"),
    pplgIndicator(20, "State dan klik tombol", "Menentukan perubahan state dan pembaruan teks setelah tombol diklik berulang kali.", "C1 Mengingat & Memahami · Inggris"),
    pplgIndicator(24, "Percabangan if-else", "Menentukan tampilan teks dan warna berdasarkan kondisi nilai.", "C3 Menerapkan"),
    pplgIndicator(26, "Sintaks Kotlin dan Compose", "Memverifikasi fungsi kata kunci Kotlin dan anotasi dasar Jetpack Compose.", "C4 Analisis", "PG kompleks · kategori"),
    pplgIndicator(27, "State hoisting dan autentikasi", "Menganalisis mekanisme berbagi state antarhalaman dan validasi akun di Compose.", "C4 Analisis", "PG kompleks · kategori")
  ]},
  { group: "MKK4 · UI Jetpack Compose", materialTitle: "UI dengan Jetpack Compose", items: [
    pplgIndicator(18, "Daftar dinamis Compose", "Memahami komponen tampilan daftar data dinamis pada Jetpack Compose.", "C1 Mengingat & Memahami"),
    pplgIndicator(21, "Susunan komponen dalam Card", "Mengidentifikasi susunan horizontal Card, Row, Icon, Spacer, dan Text.", "C1 Mengingat & Memahami · Inggris"),
    pplgIndicator(28, "Column dan OutlinedTextField", "Menganalisis susunan komponen, alignment, spacer, dan label input pada Column.", "Analisis", "MCMA · pilih 3 jawaban"),
    pplgIndicator(29, "Dependencies dan import Compose", "Menentukan dependencies dan import Material 3, Icons, serta Navigation Compose.", "Analisis", "MCMA · pilih 3 jawaban")
  ]},
  { group: "MKK4 · Navigasi, Form & Autentikasi", materialTitle: "Navigasi, Form & Autentikasi", items: [
    pplgIndicator(22, "Input kata sandi", "Menerapkan properti input Compose untuk mengamankan tampilan kata sandi.", "C3 Menerapkan"),
    pplgIndicator(23, "Logout dan back stack", "Menerapkan Navigation Compose untuk mengelola back stack saat logout.", "C3 Menerapkan"),
    pplgIndicator(30, "Rute dan navigasi halaman", "Menganalisis rute awal serta perpindahan dan navigasi kembali dengan NavController.", "Analisis", "MCMA · pilih 3 jawaban")
  ]}
];
