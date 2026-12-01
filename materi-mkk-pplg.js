window.MATERI.push(
  {
    id: "pplg-database", subject: "pplg", title: "Perancangan Basis Data: ERD & EERD",
    summary: "Basis data menyimpan informasi secara teratur. ERD dan EERD adalah gambar rancangan untuk menunjukkan benda yang datanya dicatat, sifatnya, dan hubungan antar-benda itu.",
    points: [
      "Entity adalah hal yang datanya disimpan, misalnya Siswa, Buku, atau Pesanan. Attribute adalah sifatnya, misalnya nama, judul, atau tanggal.",
      "ERD menghubungkan entity dengan relationship. Kardinalitas menunjukkan berapa banyak data dapat berhubungan, seperti satu-ke-banyak.",
      "Relasi many-to-many biasanya dipecah memakai associative entity. Contohnya, Pendaftaran menghubungkan banyak Siswa dengan banyak Kelas.",
      "Weak entity tidak dapat dikenali secara unik tanpa bantuan entity lain dan identitasnya bergantung pada entity pemilik.",
      "Attribute dapat sederhana, komposit, multivalue, turunan (derived), atau kunci (key). Simbolnya perlu dibaca menurut notasi yang digunakan."
    ],
    memory: "Entity = benda/data utama; attribute = sifatnya; relationship = hubungannya.",
    example: "Satu siswa bisa mengikuti banyak kelas dan satu kelas berisi banyak siswa. Tabel Pendaftaran menjadi associative entity yang mencatat pasangan siswa-kelas.",
    source: "Kisi-kisi MKK1 PPLG kelas XI."
  },
  {
    id: "pplg-keys-types", subject: "pplg", title: "Struktur Basis Data, Kunci & Tipe Data",
    summary: "Tabel menyimpan data dalam kolom dan baris. Tipe data memberi tahu jenis nilai yang boleh disimpan; kunci membantu mengenali dan menghubungkan setiap baris.",
    points: [
      "Kolom adalah tempat satu jenis informasi disimpan; baris adalah satu catatan atau record.",
      "Primary key (PK) membedakan setiap baris: nilainya harus unik dan tidak boleh kosong.",
      "Foreign key (FK) menyimpan rujukan ke kunci tabel lain agar hubungan data tetap cocok.",
      "INTEGER cocok untuk bilangan bulat, VARCHAR/TEXT untuk tulisan, DATE untuk tanggal, dan DECIMAL untuk angka pecahan seperti harga.",
      "Pilih tipe data sesuai isi. Menyimpan harga sebagai teks, misalnya, menyulitkan perhitungan."
    ],
    memory: "PK unik untuk baris; FK menunjuk tabel lain; tipe data cocokkan dengan isinya.",
    example: "Tabel Siswa memakai id_siswa sebagai PK. Tabel Nilai menyimpan id_siswa sebagai FK dan nilai sebagai DECIMAL.",
    source: "Kisi-kisi MKK1 PPLG kelas XI."
  },
  {
    id: "pplg-ddl", subject: "pplg", title: "SQL: DDL & Pengelolaan Skema",
    summary: "DDL (Data Definition Language) dipakai untuk membentuk atau mengubah struktur basis data. DDL mengatur tabel dan kolom, sedangkan isi tabel dikelola dengan perintah lain.",
    points: [
      "CREATE membuat database atau tabel; ALTER mengubah struktur; DROP menghapus struktur tabel atau database.",
      "DESCRIBE nama_tabel atau SHOW COLUMNS FROM nama_tabel dapat dipakai untuk memeriksa nama kolom dan tipe datanya pada sistem yang mendukungnya.",
      "ALTER TABLE dapat menambah, mengubah, atau menghapus kolom. Sintaks tepatnya bergantung pada DBMS yang digunakan.",
      "Mengubah ukuran VARCHAR dengan MODIFY atau ALTER COLUMN tidak sama dengan menghapus isi tabel.",
      "Sebelum mengubah skema, periksa data yang sudah ada dan buat cadangan bila perubahan berisiko."
    ],
    memory: "DDL mengatur bentuk tabel: CREATE membuat, ALTER mengubah, DROP menghapus.",
    example: "Untuk memperbesar kapasitas kolom alamat, gunakan ALTER TABLE dengan sintaks DBMS yang dipakai; isi baris tidak perlu dibuat ulang.",
    source: "Kisi-kisi MKK1 PPLG kelas XI."
  },
  {
    id: "pplg-dml", subject: "pplg", title: "SQL: DML & Operasi CRUD",
    summary: "CRUD adalah empat kegiatan dasar saat mengelola isi tabel: membuat data, membaca data, memperbarui, dan menghapusnya. DML menyediakan perintah SQL untuk kegiatan itu.",
    points: [
      "INSERT menambah baris; SELECT membaca atau menampilkan baris; UPDATE mengubah nilai; DELETE menghapus baris.",
      "WHERE membatasi baris yang terkena perintah. Pada UPDATE dan DELETE, WHERE yang tepat sangat penting.",
      "UPDATE tabel SET kolom = nilai WHERE syarat mengubah nilai pada baris yang memenuhi syarat.",
      "Tanpa WHERE, UPDATE atau DELETE dapat memengaruhi semua baris tabel.",
      "Coba SELECT memakai syarat yang sama sebelum menjalankan perubahan agar sasaran bisa diperiksa."
    ],
    memory: "INSERT tambah, SELECT baca, UPDATE ubah, DELETE hapus; WHERE menentukan baris.",
    example: "Sebelum mengubah kelas seorang siswa, jalankan SELECT dengan id_siswa yang sama. Lalu gunakan id itu di WHERE pada UPDATE.",
    source: "Kisi-kisi MKK1 PPLG kelas XI."
  },
  {
    id: "pplg-android-project", subject: "pplg", title: "Lingkungan Project Android & Konfigurasi",
    summary: "Project Android terdiri dari kode program, pengaturan, gambar atau teks pendukung, dan manifest. Setiap bagian punya tugas agar aplikasi dapat dibangun dengan benar.",
    points: [
      "Folder app/src/main/java atau kotlin biasanya berisi kode sumber; res berisi sumber daya seperti ikon dan teks; AndroidManifest.xml menjelaskan komponen aplikasi.",
      "Gradle files menyimpan konfigurasi build dan dependencies yang diperlukan project.",
      "Minimum SDK menetapkan versi Android paling lama yang didukung. Minimum lebih rendah dapat menjangkau lebih banyak perangkat, tetapi fitur terbaru belum tentu tersedia.",
      "Permission INTERNET di manifest meminta izin aplikasi untuk memakai jaringan; aplikasi tetap harus menangani kondisi offline dan kesalahan jaringan.",
      "Pilih Minimum SDK berdasarkan fitur yang dibutuhkan dan perangkat sasaran."
    ],
    memory: "Kode di source, aset di res, izin di Manifest, build di Gradle.",
    example: "Aplikasi katalog yang perlu mengambil daftar produk dari server menambahkan permission INTERNET pada AndroidManifest.xml.",
    source: "Kisi-kisi MKK4 PPLG kelas XI."
  },
  {
    id: "pplg-kotlin-state", subject: "pplg", title: "Kotlin, State & Logika Aplikasi",
    summary: "Kotlin adalah bahasa pemrograman yang dipakai untuk membuat aplikasi Android. Di Jetpack Compose, state menyimpan nilai yang dapat berubah dan membantu tampilan mengikuti perubahan itu.",
    points: [
      "val membuat rujukan yang tidak dapat diganti; var dapat diberi nilai baru.",
      "@Composable menandai fungsi yang dapat menyusun UI Compose. remember dan mutableStateOf sering dipakai untuk menyimpan state lokal selama komposisi.",
      "Saat state berubah, Compose dapat menggambar ulang bagian UI yang membacanya.",
      "Tombol menjalankan aksi saat diklik; aksi dapat menambah counter lalu Text menampilkan nilai terbaru.",
      "if-else memilih hasil berbeda berdasarkan kondisi, misalnya warna hijau saat nilai lulus dan merah saat belum lulus."
    ],
    memory: "State berubah → Compose membaca ulang → tampilan ikut diperbarui.",
    example: "Saat tombol ditekan, counter bertambah satu. Text yang membaca counter lalu menampilkan angka terbaru.",
    source: "Kisi-kisi MKK4 PPLG kelas XI."
  },
  {
    id: "pplg-compose-ui", subject: "pplg", title: "UI dengan Jetpack Compose",
    summary: "Jetpack Compose membuat tampilan dari fungsi dan komponen yang dapat dipadukan. Susun komponen sesuai arah, kebutuhan data, dan kenyamanan pengguna.",
    points: [
      "Column menyusun elemen dari atas ke bawah; Row menyusunnya dari kiri ke kanan.",
      "LazyColumn menampilkan daftar panjang secara efisien, biasanya dengan item yang dibangun sesuai kebutuhan layar.",
      "Card mengelompokkan konten; Text menampilkan tulisan; Icon memberi lambang; Spacer menambahkan jarak.",
      "Modifier dapat mengatur ukuran, padding, alignment, dan perilaku komponen.",
      "OutlinedTextField menerima masukan. Label yang tetap tampak membantu pengguna mengingat arti kolom."
    ],
    memory: "Column turun, Row mendatar, LazyColumn untuk daftar, Card untuk kelompok.",
    example: "Satu kartu produk dapat memakai Row untuk gambar dan keterangan, lalu Spacer untuk jarak antara nama dan harga.",
    source: "Kisi-kisi MKK4 PPLG kelas XI."
  },
  {
    id: "pplg-navigation-auth", subject: "pplg", title: "Navigasi, Form & Autentikasi",
    summary: "Navigasi mengatur perpindahan halaman aplikasi. Form menerima masukan; autentikasi memeriksa akun; pengelolaan state menentukan data apa yang perlu dibagikan ke halaman lain.",
    points: [
      "NavController menjalankan perpindahan tujuan; NavHost menghubungkan rute dengan halaman yang ditampilkan.",
      "Back stack menyimpan urutan halaman yang telah dibuka. Saat logout, tujuan login biasanya dibuka sambil menghapus halaman privat dari tumpukan.",
      "State hoisting memindahkan state ke tempat bersama agar beberapa composable dapat membaca atau mengubahnya melalui parameter dan callback.",
      "Password field memakai visualTransformation PasswordVisualTransformation agar huruf sandi tidak langsung terlihat.",
      "Validasi memeriksa masukan sebelum menerima login. Autentikasi in-memory hanya contoh belajar dan tidak menggantikan penyimpanan akun yang aman."
    ],
    memory: "NavHost menampilkan rute, NavController berpindah, state hoisting membagikan state.",
    example: "Ketika logout, aplikasi kembali ke halaman masuk dan menghapus halaman profil dari back stack agar tombol Back tidak membuka profil lagi.",
    source: "Kisi-kisi MKK4 PPLG kelas XI."
  }
);
