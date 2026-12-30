/* ============================================================
   BELAJAR JAVASCRIPT — konten materi dan interaksi halaman
   Contoh dieksekusi di iframe sandbox agar terpisah dari halaman.
   ============================================================ */

const makeExample = (title, code, output, note = "", demoHtml = "") => ({ title, code, output, note, demoHtml });

const lessons = [
  {
    id: "pengantar",
    title: "Mengenal JavaScript",
    subtitle: "Apa itu JavaScript dan bagaimana program JavaScript bekerja?",
    content: `
      <div class="info-card">
        <h3>Apa itu JavaScript?</h3>
        <p><b>JavaScript (JS)</b> adalah bahasa pemrograman yang sering dipakai untuk membuat halaman web menjadi interaktif. HTML menyusun struktur halaman, CSS mengatur tampilannya, sedangkan JavaScript mengatur perilaku atau interaksinya.</p>
        <table class="content-table"><thead><tr><th>Teknologi</th><th>Tugas utama</th><th>Contoh</th></tr></thead><tbody>
          <tr><td>HTML</td><td>Struktur dan isi</td><td>Judul, tombol, gambar</td></tr>
          <tr><td>CSS</td><td>Tampilan</td><td>Warna, ukuran, tata letak</td></tr>
          <tr><td>JavaScript</td><td>Perilaku</td><td>Menanggapi klik, menghitung, mengubah isi halaman</td></tr>
        </tbody></table>
        <h4>Bagaimana cara membuat program JavaScript?</h4>
        <ol><li>Tulis kode JavaScript pada file berekstensi <code>.js</code> atau di dalam tag <code>&lt;script&gt;</code> pada HTML.</li><li>Jalankan halaman HTML di browser.</li><li>Browser membaca HTML, menerapkan CSS, lalu menjalankan JavaScript.</li><li>Periksa hasilnya di halaman web atau Developer Tools → Console.</li></ol>
        <div class="callout"><span>💡</span><div><strong>Catatan:</strong> JavaScript juga dapat berjalan di luar browser, misalnya menggunakan Node.js. Di materi ini kita fokus pada JavaScript di browser.</div></div>
      </div>`,
    examples: [
      makeExample("Program JavaScript pertama", `console.log("Halo, JavaScript!");`, `Halo, JavaScript!`, "console.log() menulis pesan ke Console browser."),
      makeExample("Menyimpan dan menampilkan hasil", `const nama = "Jezko";\nconst pesan = "Selamat belajar, " + nama;\nconsole.log(pesan);`, `Selamat belajar, Jezko`, "Program dapat menyimpan data dalam variabel, lalu mengolahnya.")
    ]
  },
  {
    id: "file-js",
    title: "Membuat dan menghubungkan file JS",
    subtitle: "Membuat file .js terpisah, lalu menghubungkannya ke HTML.",
    content: `
      <div class="info-card">
        <h3>1. Buat file HTML dan JavaScript</h3>
        <p>Di folder proyek, buat dua file. Nama file boleh berbeda, tetapi pastikan alamat yang ditulis pada HTML sesuai dengan lokasi file sebenarnya.</p>
        <table class="content-table"><thead><tr><th>File</th><th>Isi</th></tr></thead><tbody><tr><td><code>index.html</code></td><td>Struktur halaman web</td></tr><tr><td><code>script.js</code></td><td>Kode JavaScript</td></tr></tbody></table>
        <h4>2. Tulis kode pada script.js</h4><p>Ekstensi file JavaScript adalah <code>.js</code>. Contohnya bernama <code>script.js</code>.</p>
        <h4>3. Hubungkan dari HTML</h4><p>Gunakan tag <code>&lt;script&gt;</code> dengan atribut <code>src</code>. Letakkan sebelum tag penutup <code>&lt;/body&gt;</code>, atau gunakan atribut <code>defer</code> di dalam <code>&lt;head&gt;</code>.</p>
        <div class="callout"><span>📌</span><div><strong>Arti defer:</strong> browser mengunduh file JS sambil membaca HTML, lalu menjalankannya setelah HTML selesai diparsing. Untuk file JS eksternal yang perlu mengakses elemen halaman, <code>defer</code> adalah pilihan yang praktis.</div></div>
        <p>Jika file berada di folder <code>js</code>, tulis <code>src="js/script.js"</code>. Path relatif dihitung dari lokasi file HTML.</p>
      </div>`,
    examples: [
      makeExample("Isi file index.html", `<!doctype html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <title>Belajar JS</title>\n  <script src="script.js" defer></script>\n</head>\n<body>\n  <h1>Halo!</h1>\n</body>\n</html>`, `Halaman menampilkan: Halo!\nFile script.js dijalankan setelah HTML selesai dibaca.`, "`src` menunjuk nama/path file JS. `defer` mengatur waktu eksekusi."),
      makeExample("Isi file script.js", `console.log("File JavaScript berhasil terhubung!");`, `File JavaScript berhasil terhubung!`, "Simpan kedua file di folder yang sama bila memakai src=\"script.js\".")
    ]
  },
  {
    id: "output",
    title: "Menampilkan hasil JavaScript",
    subtitle: "Mengenal console.log(), document.write(), alert(), dan innerHTML.",
    content: `
      <div class="info-card">
        <h3>Empat cara menampilkan hasil</h3>
        <p>JavaScript dapat menampilkan informasi ke Console, menulis ke dokumen, menampilkan dialog, atau mengubah isi elemen HTML.</p>
        <table class="content-table"><thead><tr><th>Metode</th><th>Hasil muncul di</th><th>Kegunaan</th></tr></thead><tbody>
          <tr><td><code>console.log()</code></td><td>Console Developer Tools</td><td>Debugging dan memeriksa nilai</td></tr>
          <tr><td><code>document.write()</code></td><td>Dokumen/halaman</td><td>Contoh dasar; jarang dipakai di aplikasi modern</td></tr>
          <tr><td><code>alert()</code></td><td>Dialog browser</td><td>Pesan sederhana yang perlu disadari pengguna</td></tr>
          <tr><td><code>innerHTML</code></td><td>Di dalam elemen HTML</td><td>Mengubah atau membaca markup di dalam elemen</td></tr>
        </tbody></table>
        <h4>Memahami innerHTML</h4>
        <p><code>innerHTML</code> adalah properti yang berisi HTML di dalam suatu elemen. Saat diberi nilai, isi di dalam elemen tersebut diganti dan browser memproses teksnya sebagai HTML.</p>
        <div class="callout warning"><span>⚠</span><div><strong>Keamanan:</strong> jangan memasukkan teks dari pengguna langsung ke <code>innerHTML</code>, karena teks tersebut dapat dianggap sebagai HTML/script. Untuk teks biasa, utamakan <code>textContent</code>.</div></div>
      </div>`,
    examples: [
      makeExample("console.log()", `console.log("Halo dari Console!");\nconsole.log(10 + 5);`, `Halo dari Console!\n15`, "Output masuk ke Console browser, bukan menjadi tulisan di halaman."),
      makeExample("document.write()", `document.write("<h2>Halo dari JavaScript</h2>");\ndocument.write("<p>Ini ditulis ke dokumen.</p>");`, `Halo dari JavaScript\nIni ditulis ke dokumen.`, "Contoh ini ditangkap sebagai output latihan. Hindari document.write() setelah halaman selesai dimuat karena dapat mengganti isi dokumen."),
      makeExample("alert()", `alert("Data berhasil disimpan!");`, `Dialog: Data berhasil disimpan!`, "Pada latihan ini, dialog ditampilkan sebagai catatan output agar tidak mengganggu halaman."),
      makeExample("Mengubah innerHTML", `document.getElementById("pesan").innerHTML = "<b>Halo!</b> JavaScript mengubah isi elemen.";`, `Halo! JavaScript mengubah isi elemen.`, "Bagian 'Halo!' tampil tebal karena dimasukkan sebagai HTML.", `<p id="pesan">Teks awal.</p>`),
      makeExample("textContent untuk teks biasa", `document.getElementById("judul").textContent = "Teks baru dari JS";`, `Teks baru dari JS`, "textContent memasukkan teks apa adanya, bukan menafsirkan tag HTML.", `<h3 id="judul">Judul awal</h3>`)
    ]
  },
  {
    id: "variabel",
    title: "Variabel: var, let, dan const",
    subtitle: "Menyimpan nilai dan memahami aturan masing-masing deklarasi.",
    content: `
      <div class="info-card">
        <h3>Apa itu variabel?</h3><p>Variabel adalah nama untuk menyimpan sebuah nilai agar dapat digunakan kembali. JavaScript memiliki tiga kata kunci deklarasi: <code>var</code>, <code>let</code>, dan <code>const</code>.</p>
        <table class="content-table"><thead><tr><th>Kata kunci</th><th>Bisa diisi ulang?</th><th>Cakupan</th><th>Aturan penting</th></tr></thead><tbody>
          <tr><td><code>var</code></td><td>Ya</td><td>Function scope</td><td>Dapat dideklarasikan ulang dalam scope yang sama; perilakunya lebih lama/legacy.</td></tr>
          <tr><td><code>let</code></td><td>Ya</td><td>Block scope</td><td>Tidak boleh dideklarasikan ulang pada scope yang sama.</td></tr>
          <tr><td><code>const</code></td><td>Tidak</td><td>Block scope</td><td>Harus langsung diberi nilai saat deklarasi; tidak dapat di-assign ulang.</td></tr>
        </tbody></table>
        <h4>Aturan penamaan variabel</h4><ul><li>Nama boleh berisi huruf, angka, garis bawah (<code>_</code>), dan dolar (<code>$</code>).</li><li>Nama tidak boleh diawali angka.</li><li>Nama tidak boleh memakai spasi atau tanda minus.</li><li>Nama variabel peka huruf besar/kecil: <code>nama</code> berbeda dari <code>Nama</code>.</li><li>Jangan gunakan kata kunci JavaScript sebagai nama variabel.</li></ul>
        <div class="callout"><span>💡</span><div>Biasakan memakai <code>const</code> ketika nilainya tidak perlu di-assign ulang. Pakai <code>let</code> ketika nilainya memang akan berubah. <code>var</code> sebaiknya dikenali karena masih ditemukan pada kode lama.</div></div>
        <p><b>Penting:</b> <code>const</code> mengunci pengikatan variabelnya, bukan membekukan isi array atau object. Properti object dan elemen array masih dapat diubah.</p>
      </div>`,
    examples: [
      makeExample("var — dapat diubah", `var umur = 15;\numur = 16;\nconsole.log(umur);`, `16`, "Deklarasi ulang dengan var di scope yang sama diperbolehkan, tetapi dapat membuat kode membingungkan."),
      makeExample("let — dapat diubah", `let skor = 10;\nskor = 20;\nconsole.log(skor);`, `20`, "let cocok untuk nilai yang akan diperbarui."),
      makeExample("const — tidak dapat di-assign ulang", `const pi = 3.14;\nconsole.log(pi);\n// pi = 3.14159; // Error jika dijalankan`, `3.14`, "Baris assignment ulang sengaja dijadikan komentar karena akan menghasilkan TypeError."),
      makeExample("const dengan array", `const anime = ["A", "B"];\nanime.push("C");\nconsole.log(anime);`, `["A", "B", "C"]`, "Isi array const dapat diubah, tetapi variabel anime tidak boleh diarahkan ke array lain.")
    ]
  },
  {
    id: "tipe-data",
    title: "Tipe data JavaScript",
    subtitle: "Mengenal tipe primitif dan tipe objek seperti array serta object.",
    content: `
      <div class="info-card">
        <h3>Dua kelompok tipe data</h3><p>Secara sederhana, tipe data JavaScript bisa dikelompokkan menjadi <b>primitif</b> dan <b>non-primitif/reference</b> (objek).</p>
        <table class="content-table"><thead><tr><th>Tipe</th><th>Contoh</th><th>Penjelasan</th></tr></thead><tbody>
          <tr><td>String</td><td><code>"Halo"</code></td><td>Teks, ditulis dengan tanda kutip.</td></tr>
          <tr><td>Number</td><td><code>17</code>, <code>3.5</code></td><td>Angka bulat maupun desimal.</td></tr>
          <tr><td>Boolean</td><td><code>true</code>, <code>false</code></td><td>Nilai benar atau salah.</td></tr>
          <tr><td>Undefined</td><td><code>undefined</code></td><td>Variabel sudah dideklarasikan tetapi belum diberi nilai.</td></tr>
          <tr><td>Null</td><td><code>null</code></td><td>Nilai kosong yang diberikan secara sengaja.</td></tr>
          <tr><td>Array</td><td><code>["A", "B"]</code></td><td>Kumpulan nilai berurutan; termasuk objek.</td></tr>
          <tr><td>Object</td><td><code>{ nama: "Rin" }</code></td><td>Kumpulan pasangan properti dan nilai.</td></tr>
        </tbody></table>
        <p>Tipe primitif juga mencakup <code>bigint</code> dan <code>symbol</code>, tetapi fokus latihan awal biasanya pada lima tipe primitif yang dibahas di atas.</p>
        <div class="callout"><span>📌</span><div><strong>Catatan typeof:</strong> <code>typeof null</code> menghasilkan <code>"object"</code> karena sejarah desain JavaScript. Untuk memeriksa array, gunakan <code>Array.isArray(nilai)</code>, bukan hanya typeof.</div></div>
      </div>`,
    examples: [
      makeExample("String, Number, Boolean", `const nama = "Mika";\nconst level = 7;\nconst aktif = true;\nconsole.log(typeof nama);\nconsole.log(typeof level);\nconsole.log(typeof aktif);`, `string\nnumber\nboolean`, "typeof digunakan untuk memeriksa jenis nilai."),
      makeExample("Undefined dan null", `let hasil;\nconst pilihan = null;\nconsole.log(hasil);\nconsole.log(pilihan);`, `undefined\nnull`, "undefined biasanya muncul ketika belum ada nilai; null menandakan kosong secara sengaja."),
      makeExample("Array dan object", `const daftar = ["HTML", "CSS", "JS"];\nconst murid = { nama: "Mika", umur: 15 };\nconsole.log(Array.isArray(daftar));\nconsole.log(murid.nama);`, `true\nMika`, "Array dapat diperiksa dengan Array.isArray(). Object berisi properti seperti nama dan umur.")
    ]
  },
  {
    id: "aritmatika",
    title: "Operator aritmatika",
    subtitle: "Melakukan perhitungan angka dengan +, -, *, /, %, ++, --, dan **.",
    content: `
      <div class="info-card"><h3>Operator dasar</h3>
        <table class="content-table"><thead><tr><th>Operator</th><th>Arti</th><th>Contoh</th><th>Hasil</th></tr></thead><tbody>
          <tr><td><code>+</code></td><td>Penjumlahan</td><td><code>8 + 2</code></td><td>10</td></tr>
          <tr><td><code>-</code></td><td>Pengurangan</td><td><code>8 - 2</code></td><td>6</td></tr>
          <tr><td><code>*</code></td><td>Perkalian</td><td><code>8 * 2</code></td><td>16</td></tr>
          <tr><td><code>/</code></td><td>Pembagian</td><td><code>8 / 2</code></td><td>4</td></tr>
          <tr><td><code>%</code></td><td>Sisa hasil bagi (modulus)</td><td><code>8 % 3</code></td><td>2</td></tr>
          <tr><td><code>**</code></td><td>Pangkat</td><td><code>2 ** 3</code></td><td>8</td></tr>
          <tr><td><code>++</code></td><td>Tambah satu</td><td><code>angka++</code></td><td>nilai bertambah 1</td></tr>
          <tr><td><code>--</code></td><td>Kurang satu</td><td><code>angka--</code></td><td>nilai berkurang 1</td></tr>
        </tbody></table>
        <h4>Perbedaan ++angka dan angka++</h4><p>Keduanya menambah nilai satu. Jika dipakai dalam ekspresi, <code>++angka</code> (prefix) menaikkan nilai dulu, sedangkan <code>angka++</code> (postfix) memakai nilai lama dulu baru menaikkan nilai.</p>
        <p>Operator <code>++</code> dan <code>--</code> dipakai pada nilai yang dapat diubah, seperti variabel <code>let</code>. Keduanya bukan untuk mengubah teks/string.</p>
      </div>`,
    examples: [
      makeExample("Operasi hitung", `const a = 10;\nconst b = 3;\nconsole.log(a + b);\nconsole.log(a - b);\nconsole.log(a * b);\nconsole.log(a / b);\nconsole.log(a % b);\nconsole.log(2 ** 4);`, `13\n7\n30\n3.3333333333333335\n1\n16`, "Operator % menghasilkan sisa pembagian, bukan hasil bagi."),
      makeExample("Increment dan decrement", `let skor = 5;\nskor++;\nconsole.log(skor);\nskor--;\nconsole.log(skor);`, `6\n5`, "Bisa ditulis skor += 1 atau skor -= 1 juga."),
      makeExample("Prefix dan postfix", `let a = 4;\nconsole.log(a++); // tampil 4, lalu a menjadi 5\nconsole.log(a);\nlet b = 4;\nconsole.log(++b); // b menjadi 5, lalu tampil 5`, `4\n5\n5`, "Perhatikan perbedaan waktu nilai dinaikkan.")
    ]
  },
  {
    id: "string-template",
    title: "Penggabungan string dan template literal",
    subtitle: "Menggabungkan teks, angka, variabel, dan menyisipkan ekspresi ke dalam string.",
    content: `
      <div class="info-card"><h3>Operator penggabungan (+)</h3><p>Operator <code>+</code> dapat menjumlahkan angka atau menggabungkan string. Jika salah satu sisi berupa string, JavaScript biasanya mengubah sisi lainnya menjadi string lalu menggabungkannya.</p>
        <h4>String dengan string, angka, dan variabel</h4><p>Contoh: <code>"Halo " + "Dunia"</code> menghasilkan <code>"Halo Dunia"</code>. Contoh <code>"Umur: " + 15</code> menghasilkan teks <code>"Umur: 15"</code>, bukan operasi penjumlahan angka.</p>
        <h4>Template literal (interpolation)</h4><p>Template literal ditulis memakai backtick (<code>\`</code>), bukan tanda kutip biasa. Placeholder ditulis dengan bentuk <code>\${...}</code>. Bagian di dalam kurung kurawal dapat berisi variabel atau ekspresi.</p>
        <table class="content-table"><thead><tr><th>Istilah</th><th>Maksud</th></tr></thead><tbody><tr><td>Template literal</td><td>String yang dibungkus backtick.</td></tr><tr><td>Placeholder</td><td>Tempat untuk menyisipkan nilai, ditulis <code>\${...}</code>.</td></tr><tr><td>Interpolation</td><td>Proses memasukkan nilai/ekspresi ke dalam string.</td></tr></tbody></table>
      </div>`,
    examples: [
      makeExample("String + string", `const teks = "Java" + "Script";\nconsole.log(teks);`, `JavaScript`, "Dua teks digabung menjadi satu string."),
      makeExample("String + angka", `console.log("Level " + 5);\nconsole.log("Total: " + (10 + 5));`, `Level 5\nTotal: 15`, "Kurung pada (10 + 5) membuat penjumlahan dilakukan lebih dulu."),
      makeExample("String + variabel", `const nama = "Mika";\nconst sapaan = "Halo, " + nama + "!";\nconsole.log(sapaan);`, `Halo, Mika!`, "Variabel nama digabungkan ke dalam string."),
      makeExample("Interpolation dengan string biasa", "const hasil = `Saya belajar JavaScript`;\nconsole.log(hasil);", `Saya belajar JavaScript`, "Backtick tetap digunakan walaupun tidak ada placeholder."),
      makeExample("Interpolation dengan variabel", "const nama = \"Mika\";\nconsole.log(`Halo, ${nama}!`);", `Halo, Mika!`, "Placeholder ${nama} diganti dengan isi variabel nama."),
      makeExample("Interpolation dengan ekspresi", "const a = 4;\nconst b = 6;\nconsole.log(`Hasilnya ${a + b}`);", `Hasilnya 10`, "Ekspresi a + b dihitung di dalam placeholder.")
    ]
  },
  {
    id: "penugasan",
    title: "Operator penugasan",
    subtitle: "Memberi nilai atau memperbarui nilai variabel dengan operator singkat.",
    content: `
      <div class="info-card"><h3>Daftar operator penugasan</h3><p>Operator penugasan menetapkan nilai ke variabel. Bentuk gabungan melakukan operasi lalu menyimpan hasilnya kembali ke variabel di sebelah kiri.</p>
        <table class="content-table"><thead><tr><th>Operator</th><th>Bentuk panjang</th><th>Contoh jika x = 10</th><th>Nilai akhir</th></tr></thead><tbody>
          <tr><td><code>=</code></td><td>Memberi nilai</td><td><code>x = 4</code></td><td>4</td></tr><tr><td><code>+=</code></td><td><code>x = x + 3</code></td><td><code>x += 3</code></td><td>13</td></tr><tr><td><code>-=</code></td><td><code>x = x - 3</code></td><td><code>x -= 3</code></td><td>7</td></tr><tr><td><code>*=</code></td><td><code>x = x * 3</code></td><td><code>x *= 3</code></td><td>30</td></tr><tr><td><code>/=</code></td><td><code>x = x / 2</code></td><td><code>x /= 2</code></td><td>5</td></tr><tr><td><code>%=</code></td><td><code>x = x % 3</code></td><td><code>x %= 3</code></td><td>1</td></tr><tr><td><code>**=</code></td><td><code>x = x ** 2</code></td><td><code>x **= 2</code></td><td>100</td></tr>
        </tbody></table><p>Catatan: setiap contoh nilai akhir di tabel dihitung dari nilai awal <code>x = 10</code> secara terpisah.</p>
      </div>`,
    examples: [
      makeExample("Menggunakan operator gabungan", `let nilai = 10;\nnilai += 5;\nconsole.log(nilai);\nnilai *= 2;\nconsole.log(nilai);\nnilai -= 4;\nconsole.log(nilai);`, `15\n30\n26`, "Setiap baris memperbarui nilai variabel nilai."),
      makeExample("Semua operator penugasan", `let x = 10;\nx = 4;\nconsole.log(x);\nx += 3; console.log(x);\nx -= 2; console.log(x);\nx *= 2; console.log(x);\nx /= 2; console.log(x);\nx %= 3; console.log(x);\nx **= 2; console.log(x);`, `4\n7\n5\n10\n5\n2\n4`, "Baca dari atas ke bawah karena nilai x terus berubah.")
    ]
  },
  {
    id: "perbandingan-logika",
    title: "Operator perbandingan dan logika",
    subtitle: "Membandingkan nilai dan menggabungkan beberapa kondisi.",
    content: `
      <div class="info-card"><h3>Operator perbandingan</h3><table class="content-table"><thead><tr><th>Operator</th><th>Arti</th><th>Contoh</th></tr></thead><tbody><tr><td><code>==</code></td><td>Sama dengan setelah konversi tipe tertentu</td><td><code>5 == "5"</code> → true</td></tr><tr><td><code>===</code></td><td>Sama nilai dan tipe (strict equality)</td><td><code>5 === "5"</code> → false</td></tr><tr><td><code>!=</code></td><td>Tidak sama setelah konversi tipe tertentu</td><td><code>5 != "5"</code> → false</td></tr><tr><td><code>!==</code></td><td>Tidak sama nilai atau tipe</td><td><code>5 !== "5"</code> → true</td></tr><tr><td><code>&gt;</code></td><td>Lebih besar</td><td><code>8 &gt; 5</code> → true</td></tr><tr><td><code>&lt;</code></td><td>Lebih kecil</td><td><code>3 &lt; 5</code> → true</td></tr><tr><td><code>&gt;=</code></td><td>Lebih besar atau sama dengan</td><td><code>5 &gt;= 5</code> → true</td></tr><tr><td><code>&lt;=</code></td><td>Lebih kecil atau sama dengan</td><td><code>4 &lt;= 5</code> → true</td></tr></tbody></table>
        <div class="callout"><span>⭐</span><div>Biasakan memakai <code>===</code> dan <code>!==</code> agar perbandingan tipe data lebih jelas. Gunakan <code>==</code> hanya ketika memang memahami aturan konversi tipenya.</div></div>
        <h3>Operator logika</h3><table class="content-table"><thead><tr><th>Operator</th><th>Nama</th><th>Arti sederhana</th></tr></thead><tbody><tr><td><code>&amp;&amp;</code></td><td>AND</td><td>true jika kedua kondisi true.</td></tr><tr><td><code>||</code></td><td>OR</td><td>true jika setidaknya satu kondisi true.</td></tr><tr><td><code>!</code></td><td>NOT</td><td>Membalik nilai true menjadi false, dan sebaliknya.</td></tr></tbody></table>
        <p><code>&amp;&amp;</code> dan <code>||</code> memakai short-circuit: JavaScript dapat berhenti memeriksa bagian selanjutnya ketika hasil sudah bisa ditentukan.</p>
      </div>`,
    examples: [
      makeExample("Perbandingan", `console.log(5 == "5");\nconsole.log(5 === "5");\nconsole.log(5 != "5");\nconsole.log(5 !== "5");\nconsole.log(8 >= 8);\nconsole.log(3 < 2);`, `true\nfalse\nfalse\ntrue\ntrue\nfalse`, "Hasil perbandingan berupa boolean: true atau false."),
      makeExample("AND, OR, dan NOT", `const punyaTiket = true;\nconst tepatWaktu = false;\nconsole.log(punyaTiket && tepatWaktu);\nconsole.log(punyaTiket || tepatWaktu);\nconsole.log(!punyaTiket);`, `false\ntrue\nfalse`, "AND perlu keduanya true; OR cukup salah satu true."),
      makeExample("Menggabungkan beberapa kondisi", `const umur = 16;\nconst punyaIzin = true;\nconsole.log(umur >= 15 && punyaIzin);`, `true`, "Kondisi gabungan bernilai true karena kedua syarat benar.")
    ]
  },
  {
    id: "kondisi",
    title: "Pengondisian: if, switch, dan ternary",
    subtitle: "Membuat program memilih tindakan berdasarkan kondisi.",
    content: `
      <div class="info-card"><h3>if, if-else, dan else-if</h3><p>Blok <code>if</code> dijalankan jika kondisi bernilai truthy. <code>else</code> menjadi pilihan saat kondisi <code>if</code> tidak terpenuhi. <code>else if</code> dipakai untuk memeriksa kondisi tambahan secara berurutan.</p>
        <h4>Sintaks if</h4><p><code>if (kondisi) { ... }</code>. Tanda kurung berisi kondisi dan kurung kurawal berisi perintah yang dijalankan.</p>
        <h3>switch</h3><p><code>switch</code> cocok ketika satu ekspresi dibandingkan dengan beberapa kemungkinan nilai.</p>
        <table class="content-table"><thead><tr><th>Bagian</th><th>Fungsi</th></tr></thead><tbody><tr><td>Ekspresi</td><td>Nilai yang akan diperiksa, ditulis setelah <code>switch ( ... )</code>.</td></tr><tr><td><code>case</code></td><td>Menyatakan kemungkinan nilai, misalnya <code>case 1:</code>, <code>case 2:</code>, <code>case 3:</code>.</td></tr><tr><td><code>break</code></td><td>Menghentikan switch setelah case yang cocok dijalankan.</td></tr><tr><td><code>default</code></td><td>Dijalankan jika tidak ada case yang cocok.</td></tr></tbody></table>
        <p>Tanpa <code>break</code>, eksekusi dapat berlanjut ke case berikutnya (fall-through). Kadang itu disengaja, tetapi biasanya pemula perlu menambahkan break.</p>
        <h3>Ternary operator</h3><p>Ternary adalah bentuk ringkas untuk memilih salah satu dari dua nilai. Bentuknya <code>kondisi ? nilaiJikaTrue : nilaiJikaFalse</code>. Gunakan untuk keputusan singkat; untuk logika panjang, if-else lebih mudah dibaca.</p>
      </div>`,
    examples: [
      makeExample("if", `const nilai = 85;\nif (nilai >= 75) {\n  console.log("Lulus");\n}`, `Lulus`, "Blok if hanya dijalankan saat syarat bernilai true."),
      makeExample("if-else dan else-if", `const nilai = 82;\nif (nilai >= 90) {\n  console.log("A");\n} else if (nilai >= 75) {\n  console.log("B");\n} else {\n  console.log("Perlu belajar lagi");\n}`, `B`, "Pemeriksaan dilakukan dari atas ke bawah; blok pertama yang cocok dijalankan."),
      makeExample("switch dengan case 1, 2, 3", `const pilihan = 2;\nswitch (pilihan) {\n  case 1:\n    console.log("Mulai");\n    break;\n  case 2:\n    console.log("Pengaturan");\n    break;\n  case 3:\n    console.log("Keluar");\n    break;\n  default:\n    console.log("Pilihan tidak tersedia");\n}`, `Pengaturan`, "Nilai pilihan cocok dengan case 2, lalu break menghentikan switch."),
      makeExample("ternary operator", `const cuaca = "cerah";\nconst pesan = cuaca === "cerah" ? "Ayo jalan" : "Di rumah dulu";\nconsole.log(pesan);`, `Ayo jalan`, "Bentuk: kondisi ? nilai true : nilai false."),
      makeExample("Kondisi di halaman", `const tombol = document.getElementById("cek");\ntombol.addEventListener("click", () => {\n  document.getElementById("hasil").textContent = "Tombol berhasil diklik!";\n});`, `Tombol berhasil diklik!`, "Klik tombol pada preview untuk melihat hasil event.", `<button id="cek" style="padding:8px 12px;cursor:pointer">Klik aku</button><p id="hasil">Belum diklik.</p>`)
    ]
  },
  {
    id: "perulangan",
    title: "Perulangan (loop) di JavaScript",
    subtitle: "Mengulang instruksi menggunakan for, for-in, for-of, while, dan do-while.",
    content: `
      <div class="info-card"><h3>Jenis-jenis perulangan</h3><table class="content-table"><thead><tr><th>Loop</th><th>Kegunaan</th><th>Catatan</th></tr></thead><tbody><tr><td><code>for</code></td><td>Ketika jumlah putaran diketahui atau dikendalikan penghitung.</td><td>Memiliki inisialisasi, kondisi, dan perubahan penghitung.</td></tr><tr><td><code>for...in</code></td><td>Mengulang nama key/properti enumerable pada object.</td><td>Untuk array biasanya bukan pilihan utama.</td></tr><tr><td><code>for...of</code></td><td>Mengulang nilai dari iterable seperti array dan string.</td><td>Praktis untuk membaca isi array.</td></tr><tr><td><code>while</code></td><td>Mengulang selama kondisi true.</td><td>Kondisi diperiksa sebelum isi loop berjalan.</td></tr><tr><td><code>do...while</code></td><td>Mirip while, tetapi isi loop dijalankan lebih dulu.</td><td>Minimal berjalan satu kali.</td></tr></tbody></table>
        <h4>Bagian dalam for</h4><p><code>for (let i = 0; i &lt; 3; i++)</code> terdiri dari: <b>inisialisasi</b> (<code>let i = 0</code>), <b>kondisi</b> (<code>i &lt; 3</code>), dan <b>perubahan</b> (<code>i++</code>). Urutan ini membuat nilai i menjadi 0, 1, lalu 2.</p>
        <div class="callout warning"><span>⚠</span><div>Pastikan kondisi loop pada akhirnya menjadi false. Jika tidak, loop dapat berjalan terus-menerus (infinite loop) dan membuat halaman tidak responsif.</div></div>
      </div>`,
    examples: [
      makeExample("for", `for (let i = 1; i <= 3; i++) {\n  console.log("Putaran " + i);\n}`, `Putaran 1\nPutaran 2\nPutaran 3`, "i++ menambah penghitung satu setiap putaran."),
      makeExample("for-in: membaca key object", `const murid = { nama: "Mika", kelas: "10A" };\nfor (const key in murid) {\n  console.log(key, murid[key]);\n}`, `nama Mika\nkelas 10A`, "for-in menghasilkan nama properti/key: nama, lalu kelas."),
      makeExample("for-of: membaca nilai array", `const bahasa = ["HTML", "CSS", "JavaScript"];\nfor (const item of bahasa) {\n  console.log(item);\n}`, `HTML\nCSS\nJavaScript`, "for-of mengambil nilai elemen satu per satu."),
      makeExample("while", `let hitung = 1;\nwhile (hitung <= 3) {\n  console.log(hitung);\n  hitung++;\n}`, `1\n2\n3`, "Kondisi dicek sebelum isi loop dijalankan."),
      makeExample("do-while", `let angka = 5;\ndo {\n  console.log(angka);\n  angka++;\n} while (angka < 5);`, `5`, "Walaupun kondisi awal false, isi do tetap dijalankan satu kali.")
    ]
  },
  {
    id: "fungsi",
    title: "Fungsi JavaScript",
    subtitle: "Memahami built-in function, fungsi buatan sendiri, parameter, return, dan arrow function.",
    content: `
      <div class="info-card"><h3>Apa itu fungsi?</h3><p>Fungsi adalah blok kode yang dibuat untuk melakukan tugas tertentu dan dapat dipanggil ketika diperlukan. Fungsi membantu menghindari penulisan kode yang sama berulang kali.</p>
        <h4>Built-in function dan user-defined function</h4><ul><li><b>Built-in:</b> fungsi yang disediakan JavaScript atau lingkungan browser, misalnya <code>parseInt()</code>, <code>Number()</code>, <code>String()</code>, dan <code>alert()</code>.</li><li><b>User-defined:</b> fungsi yang kita buat sendiri sesuai kebutuhan.</li></ul>
        <h4>Deklarasi fungsi, pemanggilan, parameter, dan argumen</h4><p>Deklarasi fungsi dibuat dengan kata kunci <code>function</code>, nama fungsi, parameter dalam tanda kurung, dan isi fungsi di dalam kurung kurawal. Untuk menjalankannya, tulis nama fungsi diikuti <code>()</code>.</p><p><b>Parameter</b> adalah nama tempat menerima data pada definisi fungsi. <b>Argumen</b> adalah nilai nyata yang dikirim saat fungsi dipanggil.</p>
        <h4>return</h4><p><code>return</code> mengirim nilai keluar dari fungsi dan langsung mengakhiri eksekusi fungsi tersebut. Nilai yang dikembalikan bisa disimpan ke variabel.</p>
        <h4>Cakupan fungsi (scope)</h4><p>Variabel lokal yang dibuat di dalam fungsi hanya dapat diakses dari dalam fungsi dan blok bersarangnya. Variabel global dideklarasikan di luar fungsi dan dapat diakses dari area yang sesuai. Utamakan scope yang sempit agar program mudah dirawat.</p>
        <h4>Function expression dan arrow function</h4><p>Function expression menyimpan fungsi ke dalam variabel. Arrow function memakai tanda <code>=&gt;</code> dan biasanya lebih ringkas. Arrow function tidak mempunyai <code>this</code> sendiri; perilaku <code>this</code>-nya mengikuti scope luar.</p>
      </div>`,
    examples: [
      makeExample("Built-in function", `const angka = "25";\nconsole.log(Number(angka));\nconsole.log(parseInt("42px"));\nconsole.log(String(100));`, `25\n42\n100`, "Number(), parseInt(), dan String() adalah fungsi bawaan."),
      makeExample("Deklarasi dan memanggil fungsi", `function sapa() {\n  console.log("Halo, selamat belajar!");\n}\nsapa();`, `Halo, selamat belajar!`, "Definisi fungsi belum menjalankan isinya sampai fungsi dipanggil dengan sapa()."),
      makeExample("Parameter dan argumen", `function sapa(nama) {\n  console.log("Halo, " + nama);\n}\nsapa("Mika");`, `Halo, Mika`, "nama adalah parameter; \"Mika\" adalah argumen."),
      makeExample("return", `function tambah(a, b) {\n  return a + b;\n}\nconst hasil = tambah(4, 6);\nconsole.log(hasil);`, `10`, "return mengirim nilai 10 ke variabel hasil."),
      makeExample("Scope lokal", `const pesan = "Global";\nfunction tampilkan() {\n  const lokal = "Di dalam fungsi";\n  console.log(pesan);\n  console.log(lokal);\n}\ntampilkan();`, `Global\nDi dalam fungsi`, "Variabel lokal hanya tersedia di dalam fungsi tempat ia dibuat."),
      makeExample("Function expression", `const kali = function(a, b) {\n  return a * b;\n};\nconsole.log(kali(3, 4));`, `12`, "Fungsi anonim disimpan di variabel kali."),
      makeExample("Arrow function", `const bagi = (a, b) => {\n  return a / b;\n};\nconsole.log(bagi(12, 3));\n\nconst kuadrat = angka => angka ** 2;\nconsole.log(kuadrat(5));`, `4\n25`, "Jika hanya satu parameter, tanda kurung boleh dihilangkan. Jika isi hanya satu ekspresi, return implisit dapat digunakan.")
    ]
  },
  {
    id: "array-dasar",
    title: "Array: membuat, mengakses, dan mengubah",
    subtitle: "Menyimpan banyak nilai dalam satu variabel berurutan.",
    content: `
      <div class="info-card"><h3>Apa itu array?</h3><p>Array adalah struktur data untuk menyimpan beberapa nilai dalam satu variabel. Setiap elemen memiliki indeks, dimulai dari <b>0</b>. Array dapat berisi tipe data yang berbeda, walaupun sering kali lebih mudah dikelola jika elemennya sejenis.</p>
        <h4>Cara membuat array</h4><p>Gunakan kurung siku <code>[]</code> dan pisahkan elemen dengan koma. Array kosong ditulis <code>const daftar = [];</code>.</p>
        <h4>Mengakses dan mengubah elemen</h4><p>Gunakan nama array diikuti indeks dalam kurung siku, misalnya <code>buah[0]</code>. Untuk mengubah, lakukan assignment ke indeks itu. Properti <code>length</code> menunjukkan jumlah elemen.</p>
        <div class="callout"><span>📌</span><div>Array memakai indeks mulai dari 0. Jadi elemen pertama adalah indeks 0, elemen kedua indeks 1, dan seterusnya. Indeks yang tidak berisi elemen umumnya menghasilkan <code>undefined</code> saat dibaca.</div></div>
      </div>`,
    examples: [
      makeExample("Membuat array", `const buah = ["Apel", "Mangga", "Jeruk"];\nconsole.log(buah);\nconsole.log(buah.length);`, `["Apel", "Mangga", "Jeruk"]\n3`, "Elemen dipisahkan dengan koma; length menghitung jumlah elemen."),
      makeExample("Mengakses elemen", `const anime = ["Naruto", "One Piece", "Bleach"];\nconsole.log(anime[0]);\nconsole.log(anime[1]);`, `Naruto\nOne Piece`, "Indeks pertama adalah 0, bukan 1."),
      makeExample("Mengubah elemen", `const anime = ["Naruto", "One Piece", "Bleach"];\nanime[1] = "Demon Slayer";\nconsole.log(anime);`, `["Naruto", "Demon Slayer", "Bleach"]`, "Walaupun dideklarasikan dengan const, elemen array tetap dapat diubah."),
      makeExample("Array campuran dan akses indeks", `const data = ["Mika", 15, true];\nconsole.log(data[0]);\nconsole.log(data[1]);\nconsole.log(data[2]);\nconsole.log(data[5]);`, `Mika\n15\ntrue\nundefined`, "Indeks yang belum mempunyai elemen memberikan undefined.")
    ]
  },
  {
    id: "array-metode",
    title: "Properti dan metode Array",
    subtitle: "Menambah, menghapus, menggabungkan, mencari, dan mengambil bagian array.",
    content: `
      <div class="info-card"><h3>Properti dan metode array yang penting</h3><table class="content-table"><thead><tr><th>Metode/properti</th><th>Fungsi</th><th>Catatan</th></tr></thead><tbody>
        <tr><td><code>length</code></td><td>Mendapatkan jumlah elemen.</td><td>Properti, bukan metode.</td></tr><tr><td><code>push()</code></td><td>Menambah elemen di akhir.</td><td>Mengubah array asli.</td></tr><tr><td><code>pop()</code></td><td>Menghapus elemen terakhir.</td><td>Mengubah array asli dan mengembalikan elemen terhapus.</td></tr><tr><td><code>shift()</code></td><td>Menghapus elemen pertama.</td><td>Mengubah array asli.</td></tr><tr><td><code>unshift()</code></td><td>Menambah elemen di awal.</td><td>Mengubah array asli.</td></tr><tr><td><code>concat()</code></td><td>Menggabungkan array.</td><td>Menghasilkan array baru.</td></tr><tr><td><code>indexOf()</code></td><td>Mencari indeks suatu nilai.</td><td>Menghasilkan -1 jika tidak ditemukan.</td></tr><tr><td><code>slice()</code></td><td>Mengambil sebagian array.</td><td>Tidak mengubah array asli; indeks akhir tidak ikut.</td></tr>
      </tbody></table>
      <div class="callout"><span>🔎</span><div>JavaScript peka huruf besar/kecil. Penulisan yang benar adalah <code>indexOf()</code>, bukan <code>indexof()</code>. Tanda kurung <code>()</code> dipakai saat memanggil metode.</div></div>
      </div>`,
    examples: [
      makeExample("push() dan pop()", `const angka = [1, 2];\nangka.push(3);\nconsole.log(angka);\nconst terhapus = angka.pop();\nconsole.log(terhapus);\nconsole.log(angka);`, `[1, 2, 3]\n3\n[1, 2]`, "push menambah di akhir, pop menghapus dari akhir."),
      makeExample("shift() dan unshift()", `const nama = ["Budi", "Sari"];\nnama.unshift("Ayu");\nconsole.log(nama);\nconst awal = nama.shift();\nconsole.log(awal);\nconsole.log(nama);`, `["Ayu", "Budi", "Sari"]\nAyu\n["Budi", "Sari"]`, "unshift menambah di awal, shift menghapus dari awal."),
      makeExample("concat()", `const depan = [1, 2];\nconst belakang = [3, 4];\nconst gabung = depan.concat(belakang);\nconsole.log(gabung);\nconsole.log(depan);`, `[1, 2, 3, 4]\n[1, 2]`, "concat menghasilkan array baru; array asal tidak berubah."),
      makeExample("indexOf()", `const buah = ["Apel", "Mangga", "Jeruk"];\nconsole.log(buah.indexOf("Mangga"));\nconsole.log(buah.indexOf("Nanas"));`, `1\n-1`, "Menghasilkan indeks saat ditemukan dan -1 ketika tidak ada."),
      makeExample("slice()", `const angka = [10, 20, 30, 40, 50];\nconsole.log(angka.slice(1, 4));\nconsole.log(angka);`, `[20, 30, 40]\n[10, 20, 30, 40, 50]`, "slice(1, 4) mengambil indeks 1 sampai sebelum indeks 4; array asli tetap.")
    ]
  },
  {
    id: "object",
    title: "Object pada JavaScript",
    subtitle: "Membuat object, membaca/mengubah properti, dan membuat metode.",
    content: `
      <div class="info-card"><h3>Apa itu object?</h3><p>Object menyimpan data dalam pasangan <b>key dan value</b> (properti dan nilainya). Berbeda dari array yang umumnya diakses dengan indeks angka, properti object diakses melalui nama key.</p>
        <h4>Membuat object</h4><p>Object literal ditulis dengan kurung kurawal <code>{}</code>. Properti dipisahkan dengan koma, dan pasangan nama-properti dengan nilai ditulis <code>key: value</code>.</p>
        <h4>Mengakses properti</h4><p>Gunakan dot notation: <code>murid.nama</code>, atau bracket notation: <code>murid["nama"]</code>. Bracket notation berguna saat nama properti disimpan dalam variabel atau memiliki karakter khusus.</p>
        <h4>Mengubah, menambah, dan menghapus properti</h4><p>Assignment mengubah nilai atau menambahkan properti baru. Gunakan operator <code>delete</code> untuk menghapus properti.</p>
        <h4>Metode pada object</h4><p>Metode adalah fungsi yang menjadi properti object. Kata kunci <code>this</code> di dalam metode biasa umumnya merujuk ke object yang memanggil metode tersebut.</p>
      </div>`,
    examples: [
      makeExample("Membuat object", `const karakter = {\n  nama: "Mika",\n  level: 12,\n  aktif: true\n};\nconsole.log(karakter);`, `nama: Mika\nlevel: 12\naktif: true`, "Setiap properti ditulis sebagai key: value dan dipisahkan koma."),
      makeExample("Mengakses properti", `const karakter = { nama: "Mika", level: 12 };\nconsole.log(karakter.nama);\nconsole.log(karakter["level"]);`, `Mika\n12`, "Dot notation dan bracket notation sama-sama dapat digunakan."),
      makeExample("Mengubah dan menambah properti", `const karakter = { nama: "Mika", level: 12 };\nkarakter.level = 13;\nkarakter.kekuatan = "Petir";\nconsole.log(karakter.level);\nconsole.log(karakter.kekuatan);`, `13\nPetir`, "Assignment ke properti yang ada mengubah nilai; key baru akan menambahkan properti."),
      makeExample("Menghapus properti", `const karakter = { nama: "Mika", level: 12 };\ndelete karakter.level;\nconsole.log(karakter);`, `nama: Mika`, "delete menghapus properti level dari object."),
      makeExample("Membuat metode object", `const karakter = {\n  nama: "Mika",\n  sapa: function() {\n    return "Halo, aku " + this.nama;\n  }\n};\nconsole.log(karakter.sapa());`, `Halo, aku Mika`, "Metode dipanggil dengan karakter.sapa(). this.nama mengambil properti nama dari object.")
    ]
  },
  {
    id: "dom",
    title: "DOM (Document Object Model)",
    subtitle: "Memahami bagaimana JavaScript melihat dan mengubah halaman HTML.",
    content: `
      <div class="info-card"><h3>Apa itu DOM?</h3><p><b>DOM</b> adalah singkatan dari <i>Document Object Model</i>. Browser membentuk dokumen HTML menjadi struktur seperti pohon (tree) yang terdiri dari node. Elemen HTML menjadi objek yang dapat dibaca dan diubah dengan JavaScript.</p>
        <p>Melalui DOM, JavaScript dapat memilih elemen, mengganti teks atau HTML, mengubah atribut dan style, membuat elemen baru, serta merespons tindakan pengguna.</p>
        <h4>Gambaran sederhana struktur DOM</h4><div class="dom-tree"><div class="tree-node root-node">document</div><div class="tree-branch"><div class="tree-node">html</div><div class="tree-branch"><div class="tree-node">head</div><div class="tree-node">body</div><div class="tree-branch"><div class="tree-node leaf-node">h1</div><div class="tree-node leaf-node">p</div><div class="tree-node leaf-node">button</div></div></div></div></div>
        <p>Objek global <code>document</code> menjadi pintu masuk untuk mengakses struktur DOM pada halaman saat ini.</p>
        <div class="callout"><span>🧩</span><div>HTML membentuk struktur awal. DOM adalah representasi objek dari struktur tersebut yang dapat dimanipulasi setelah browser membacanya.</div></div>
      </div>`,
    examples: [
      makeExample("Mengubah teks dan style lewat DOM", `const judul = document.getElementById("judul-demo");\njudul.textContent = "DOM berhasil diubah!";\njudul.style.color = "#2767b8";`, `Judul berubah menjadi: DOM berhasil diubah!`, "JavaScript memilih elemen lalu mengubah teks dan warna teks.", `<h3 id="judul-demo">Judul awal</h3>`),
      makeExample("Membuat elemen baru", `const daftar = document.getElementById("daftar-demo");\nconst item = document.createElement("li");\nitem.textContent = "Belajar DOM";\ndaftar.appendChild(item);`, `Daftar bertambah satu item: Belajar DOM`, "createElement() membuat elemen; appendChild() memasukkannya ke halaman.", `<ul id="daftar-demo"><li>Belajar HTML</li><li>Belajar CSS</li></ul>`)
    ]
  },
  {
    id: "selector-dom",
    title: "Mengambil elemen HTML dengan JavaScript",
    subtitle: "Menggunakan getElementById, getElementsByTagName, getElementsByClassName, querySelector, dan querySelectorAll.",
    content: `
      <div class="info-card"><h3>Metode memilih elemen</h3><table class="content-table"><thead><tr><th>Metode</th><th>Cara memilih</th><th>Hasil</th></tr></thead><tbody>
        <tr><td><code>getElementById("id")</code></td><td>Elemen dengan id tertentu.</td><td>Satu elemen atau null.</td></tr>
        <tr><td><code>getElementsByTagName("p")</code></td><td>Semua elemen dengan nama tag.</td><td>HTMLCollection (kumpulan mirip array).</td></tr>
        <tr><td><code>getElementsByClassName("item")</code></td><td>Semua elemen dengan class tertentu.</td><td>HTMLCollection.</td></tr>
        <tr><td><code>querySelector(".item")</code></td><td>Elemen pertama yang cocok dengan CSS selector.</td><td>Satu elemen atau null.</td></tr>
        <tr><td><code>querySelectorAll(".item")</code></td><td>Semua elemen yang cocok dengan CSS selector.</td><td>NodeList.</td></tr>
      </tbody></table>
        <h4>Aturan selector</h4><ul><li>Id memakai tanda pagar: <code>#judul</code>.</li><li>Class memakai titik: <code>.menu</code>.</li><li>Nama tag ditulis langsung: <code>p</code>, <code>h1</code>, <code>button</code>.</li><li>Selector CSS bisa digabung, misalnya <code>div.kartu p</code>.</li></ul>
        <h4>Bagaimana cara mengedit elemen yang sudah dipilih?</h4><p>Setelah elemen didapat, gunakan properti seperti <code>textContent</code>, <code>innerHTML</code>, <code>style</code>, atau atribut seperti <code>src</code> dan <code>href</code>. Untuk koleksi, gunakan indeks atau loop untuk mengubah tiap elemen.</p>
        <div class="callout warning"><span>⚠</span><div><strong>Perlu diingat:</strong> <code>getElementsByTagName()</code> dan <code>getElementsByClassName()</code> mengembalikan HTMLCollection yang bersifat live. <code>querySelectorAll()</code> mengembalikan NodeList statis. Untuk pemula, gunakan <code>querySelector()</code> saat hanya membutuhkan satu elemen.</div></div>
      </div>`,
    examples: [
      makeExample("getElementById()", `const judul = document.getElementById("judul");\njudul.textContent = "Judul diperbarui";`, `Judul diperbarui`, "ID sebaiknya unik dalam satu halaman.", `<h3 id="judul">Judul lama</h3>`),
      makeExample("getElementsByTagName()", `const paragraf = document.getElementsByTagName("p");\nparagraf[0].textContent = "Paragraf pertama diedit";\nconsole.log(paragraf.length);`, `Paragraf pertama diedit\n2`, "Hasilnya kumpulan elemen; gunakan indeks atau perulangan.", `<p>Paragraf satu</p><p>Paragraf dua</p>`),
      makeExample("getElementsByClassName()", `const item = document.getElementsByClassName("item");\nitem[1].textContent = "Item kedua diedit";\nconsole.log(item.length);`, `Item kedua diedit\n2`, "Nama class ditulis tanpa titik pada getElementsByClassName().", `<p class="item">Item satu</p><p class="item">Item dua</p>`),
      makeExample("querySelector()", `const kartu = document.querySelector(".kartu");\nkartu.textContent = "Kartu pertama dipilih";`, `Kartu pertama dipilih`, "querySelector menerima CSS selector dan mengambil kecocokan pertama.", `<div class="kartu">Kartu A</div><div class="kartu">Kartu B</div>`),
      makeExample("querySelectorAll()", `const semuaKartu = document.querySelectorAll(".kartu");\nsemuaKartu.forEach((kartu, index) => {\n  kartu.textContent = "Kartu nomor " + (index + 1);\n});\nconsole.log(semuaKartu.length);`, `Kartu nomor 1\nKartu nomor 2\n2`, "querySelectorAll menghasilkan NodeList; forEach() dapat dipakai untuk setiap elemen.", `<div class="kartu">A</div><div class="kartu">B</div>`),
      makeExample("Mengubah beberapa properti", `const tombol = document.querySelector("#tombol");\ntombol.textContent = "Sudah diubah";\ntombol.style.backgroundColor = "#2463a6";\ntombol.style.color = "white";`, `Tombol berubah teks dan warnanya.`, "Properti style dapat diubah dengan nama camelCase, misalnya backgroundColor.", `<button id="tombol" style="padding:9px;border:0;border-radius:6px">Tombol awal</button>`)
    ]
  },
  {
    id: "dom-properties",
    title: "Properti untuk mengubah elemen HTML",
    subtitle: "Mengedit isi, atribut, dan tampilan elemen setelah mengambilnya dari DOM.",
    content: `
      <div class="info-card">
        <h3>Setelah elemen dipilih, kamu bisa mengubahnya</h3>
        <p>Misalnya, <code>const judul = document.querySelector("h1")</code> mengambil elemen <code>h1</code>. Variabel <code>judul</code> sekarang menyimpan referensi ke objek elemen tersebut. Dari situ, JavaScript dapat membaca atau mengubah properti elemen.</p>
        <h4>1. <code>element.innerHTML</code> — membaca atau mengganti isi HTML</h4>
        <p><code>innerHTML</code> berisi markup yang berada di dalam sebuah elemen. Saat kamu memberi nilai baru, isi sebelumnya diganti dan string diproses sebagai HTML.</p>
        <pre class="syntax-block"><code>const kotak = document.querySelector("#kotak");
kotak.innerHTML = "&lt;strong&gt;Teks tebal&lt;/strong&gt;";</code></pre>
        <p>Hasilnya: tulisan <b>Teks tebal</b> tampil tebal di dalam elemen dengan id <code>kotak</code>. Untuk teks biasa, lebih aman dan lebih sederhana menggunakan <code>textContent</code>.</p>
        <div class="callout warning"><span>⚠️</span><div><strong>Peringatan keamanan:</strong> jangan memasukkan teks dari pengguna atau sumber luar yang belum dipercaya ke <code>innerHTML</code>. Browser dapat menafsirkannya sebagai markup. Gunakan <code>textContent</code> jika hanya ingin menampilkan teks.</div></div>
        <h4>2. <code>element.attribute</code> — mengubah properti/atribut</h4>
        <p>Beberapa atribut HTML memiliki properti JavaScript dengan nama yang serupa. Contohnya <code>gambar.src</code>, <code>tautan.href</code>, <code>input.value</code>, <code>input.disabled</code>, dan <code>gambar.alt</code>.</p>
        <pre class="syntax-block"><code>const gambar = document.querySelector("img");
gambar.alt = "Pemandangan gunung";

const input = document.querySelector("input");
input.placeholder = "Masukkan nama";
input.disabled = true;</code></pre>
        <p>Jika ingin mengelola atribut secara langsung, gunakan <code>setAttribute("nama", "nilai")</code>, <code>getAttribute("nama")</code>, atau <code>removeAttribute("nama")</code>.</p>
        <div class="callout"><span>🔎</span><div><strong>Properti vs atribut:</strong> atribut adalah nilai yang tertulis pada HTML. Properti adalah nilai pada objek DOM. Keduanya sering berkaitan, tetapi tidak selalu identik. Contohnya, <code>input.value</code> mencerminkan nilai input saat ini.</div></div>
        <h4>3. <code>element.style.property</code> — mengubah CSS langsung</h4>
        <p>Properti CSS yang memakai tanda hubung ditulis dengan <b>camelCase</b> di JavaScript. Contoh: <code>background-color</code> menjadi <code>backgroundColor</code>, <code>font-size</code> menjadi <code>fontSize</code>, dan <code>border-radius</code> menjadi <code>borderRadius</code>.</p>
        <pre class="syntax-block"><code>const kartu = document.querySelector(".kartu");
kartu.style.backgroundColor = "gold";
kartu.style.fontSize = "20px";
kartu.style.borderRadius = "12px";</code></pre>
        <p>Untuk desain yang memiliki banyak keadaan, biasanya lebih rapi mengubah class dengan <code>classList.add()</code>, <code>classList.remove()</code>, atau <code>classList.toggle()</code> daripada mengatur banyak style satu per satu.</p>
      </div>`,
    examples: [
      makeExample("Mengubah innerHTML dan textContent", `const kotak = document.getElementById("kotak");\nkotak.innerHTML = "<strong>Belajar JavaScript</strong>";\n\nconst pesan = document.getElementById("pesan");\npesan.textContent = "Teks dimasukkan apa adanya.";`, `Belajar JavaScript\nTeks dimasukkan apa adanya.`, "innerHTML memproses tag HTML. textContent memasukkan teks biasa.", `<div id="kotak">Isi awal kotak</div><p id="pesan">Pesan awal</p>`),
      makeExample("Mengubah atribut/properti elemen", `const tautan = document.getElementById("tautan");\ntautan.href = "https://example.com";\ntautan.textContent = "Buka contoh.com";\ntautan.title = "Tautan contoh";\n\nconst input = document.getElementById("nama");\ninput.placeholder = "Tulis nama di sini";\ninput.setAttribute("aria-label", "Kolom nama");\nconsole.log(input.getAttribute("placeholder"));`, `Buka contoh.com\nTulis nama di sini`, "Gunakan .property untuk properti elemen dan setAttribute/getAttribute untuk atribut HTML.", `<a id="tautan" href="#">Tautan lama</a><br><input id="nama" placeholder="Nama lama">`),
      makeExample("Mengubah style dengan camelCase", `const kartu = document.getElementById("kartu");\nkartu.style.backgroundColor = "#dff3e8";\nkartu.style.color = "#164c32";\nkartu.style.padding = "16px";\nkartu.style.borderRadius = "12px";\nkartu.style.fontSize = "18px";`, `Kartu berubah warna, ukuran teks, jarak, dan sudutnya.`, "Ingat: CSS background-color ditulis backgroundColor di JavaScript.", `<div id="kartu" style="border:1px solid #ccc;padding:8px">Kartu sebelum diubah</div>`),
      makeExample("Menghapus dan mengatur atribut", `const tombol = document.getElementById("aksi");\ntombol.disabled = true;\ntombol.setAttribute("title", "Tombol sedang nonaktif");\nconsole.log(tombol.getAttribute("title"));\ntombol.removeAttribute("title");\nconsole.log(tombol.hasAttribute("title"));`, `Tombol sedang nonaktif\nfalse`, "disabled adalah properti boolean. removeAttribute() menghapus atribut bernama title.", `<button id="aksi">Tombol demo</button>`)
    ]
  },
  {
    id: "dom-create-remove",
    title: "Membuat, menambahkan, menghapus, dan mengganti elemen",
    subtitle: "Mengelola node HTML dengan createElement(), appendChild(), removeChild(), dan replaceChild().",
    content: `
      <div class="info-card">
        <h3>Empat metode DOM untuk mengelola elemen</h3>
        <p>Selain mengedit elemen yang sudah ada, JavaScript dapat membuat elemen baru, memasukkannya ke halaman, menghapusnya, atau mengganti elemen lama.</p>
        <h4>1. <code>document.createElement()</code> — membuat elemen baru</h4>
        <pre class="syntax-block"><code>const paragraf = document.createElement("p");
paragraf.textContent = "Paragraf baru";</code></pre>
        <p>Argumennya adalah nama tag dalam bentuk string, misalnya <code>"p"</code>, <code>"div"</code>, <code>"li"</code>, atau <code>"button"</code>. Elemen yang dibuat belum tampil di halaman sampai dimasukkan ke DOM.</p>
        <h4>2. <code>parent.appendChild(child)</code> — menambahkan elemen</h4>
        <pre class="syntax-block"><code>const daftar = document.querySelector("ul");
const item = document.createElement("li");
item.textContent = "Belajar DOM";
daftar.appendChild(item);</code></pre>
        <p><code>appendChild()</code> memasukkan node sebagai anak paling akhir dari parent. Jika node tersebut sudah berada di tempat lain, node dipindahkan, bukan digandakan.</p>
        <h4>3. <code>parent.removeChild(child)</code> — menghapus elemen</h4>
        <pre class="syntax-block"><code>const daftar = document.querySelector("ul");
const item = document.querySelector("li");
daftar.removeChild(item);</code></pre>
        <p>Elemen yang akan dihapus harus merupakan anak langsung dari parent yang dipanggil. Cara ringkas modern untuk menghapus elemen yang sudah dipilih adalah <code>item.remove()</code>.</p>
        <h4>4. <code>parent.replaceChild(newChild, oldChild)</code> — mengganti elemen</h4>
        <pre class="syntax-block"><code>const daftar = document.querySelector("ul");
const lama = document.querySelector("li");
const baru = document.createElement("li");
baru.textContent = "Materi diperbarui";
daftar.replaceChild(baru, lama);</code></pre>
        <div class="callout warning"><span>⚠️</span><div><strong>Urutan parameter penting:</strong> <code>replaceChild(elemenBaru, elemenLama)</code>. Elemen baru ditulis lebih dahulu, baru elemen yang diganti. Pastikan elemen lama benar-benar anak dari parent tersebut.</div></div>
        <p>Tips: gunakan <code>textContent</code> untuk isi teks, tambahkan class dengan <code>classList</code>, lalu masukkan elemen setelah semua isinya siap. Pola ini lebih rapi daripada membuat markup panjang dengan <code>innerHTML</code>.</p>
      </div>`,
    examples: [
      makeExample("createElement() dan appendChild()", `const daftar = document.getElementById("daftar");\nconst item = document.createElement("li");\nitem.textContent = "Belajar JavaScript";\nitem.classList.add("item-baru");\ndaftar.appendChild(item);`, `Daftar sekarang memiliki item baru: Belajar JavaScript`, "createElement membuat node. appendChild memasukkannya sebagai anak terakhir.", `<ul id="daftar"><li>Belajar HTML</li><li>Belajar CSS</li></ul>`),
      makeExample("removeChild() dengan pengecekan", `const daftar = document.getElementById("daftar");\nconst item = document.getElementById("hapus-saya");\n\nif (item && item.parentNode === daftar) {\n  daftar.removeChild(item);\n  console.log("Elemen berhasil dihapus");\n} else {\n  console.log("Elemen tidak ditemukan di dalam daftar");\n}`, `Elemen berhasil dihapus`, "Periksa keberadaan elemen agar tidak terjadi error saat node tidak ditemukan.", `<ul id="daftar"><li>Dipertahankan</li><li id="hapus-saya">Hapus elemen ini</li></ul>`),
      makeExample("replaceChild() — ganti elemen lama", `const daftar = document.getElementById("daftar");\nconst lama = document.getElementById("lama");\nconst baru = document.createElement("li");\nbaru.textContent = "Elemen baru menggantikan elemen lama";\nbaru.id = "baru";\ndaftar.replaceChild(baru, lama);`, `Elemen lama sudah diganti oleh elemen baru.`, "Format wajib: parent.replaceChild(newChild, oldChild).", `<ul id="daftar"><li id="lama">Elemen lama</li><li>Elemen tetap</li></ul>`),
      makeExample("Demo interaktif: tambah, hapus, dan ganti", `const daftar = document.getElementById("daftar-demo");\ndocument.getElementById("tambah").addEventListener("click", () => {\n  const item = document.createElement("li");\n  item.textContent = "Item baru " + (daftar.children.length + 1);\n  daftar.appendChild(item);\n});\ndocument.getElementById("hapus").addEventListener("click", () => {\n  if (daftar.lastElementChild) {\n    daftar.removeChild(daftar.lastElementChild);\n  }\n});\ndocument.getElementById("ganti").addEventListener("click", () => {\n  const lama = daftar.firstElementChild;\n  if (lama) {\n    const baru = document.createElement("li");\n    baru.textContent = "Item pertama diganti";\n    daftar.replaceChild(baru, lama);\n  }\n});\nconsole.log("Coba tekan tombol pada preview.");`, `Coba tekan Tambah, Hapus, dan Ganti pada preview.`, "Contoh ini memasang event listener agar kamu dapat menguji empat metode DOM secara langsung.", `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px"><button id="tambah">Tambah</button><button id="hapus">Hapus</button><button id="ganti">Ganti</button></div><ul id="daftar-demo"><li>Item awal 1</li><li>Item awal 2</li></ul>`)
    ]
  },
  {
    id: "event-handler",
    title: "Event handler dan addEventListener()",
    subtitle: "Membuat JavaScript bereaksi terhadap klik, ketikan, perubahan form, dan tindakan pengguna lainnya.",
    content: `
      <div class="info-card">
        <h3>Apa itu event?</h3>
        <p><b>Event</b> adalah kejadian yang dapat dideteksi browser, misalnya tombol diklik, tombol keyboard ditekan, input berubah, halaman selesai dimuat, atau media mulai diputar. <b>Event handler</b> adalah fungsi yang dijalankan ketika event terjadi.</p>
        <h4>Cara 1 — menulis event handler di atribut HTML</h4>
        <pre class="syntax-block"><code>&lt;button onclick="sapa()"&gt;Klik aku&lt;/button&gt;

&lt;script&gt;
function sapa() {
  alert("Halo!");
}
&lt;/script&gt;</code></pre>
        <p>Nama atribut memakai awalan <code>on</code>, misalnya <code>onclick</code>. Cara ini mudah untuk contoh singkat, tetapi mencampur HTML dan JavaScript. Fungsi yang dipanggil harus bisa dijangkau dari atribut tersebut; contoh klasik di atas memakai script biasa, bukan fungsi lokal yang tersembunyi di module.</p>
        <h4>Cara 2 — memakai properti event di JavaScript</h4>
        <pre class="syntax-block"><code>const tombol = document.querySelector("#tombol");
tombol.onclick = function(event) {
  console.log("Tombol diklik");
};</code></pre>
        <p>Nama propertinya juga memakai awalan <code>on</code>, tetapi assignment baru ke <code>onclick</code> akan menggantikan handler sebelumnya pada properti itu.</p>
        <h4>Cara 3 — memakai <code>addEventListener()</code> (disarankan)</h4>
        <pre class="syntax-block"><code>const tombol = document.querySelector("#tombol");
tombol.addEventListener("click", function(event) {
  console.log("Tombol diklik");
});</code></pre>
        <p>Di <code>addEventListener()</code>, tulis nama event tanpa awalan <code>on</code>: gunakan <code>"click"</code>, bukan <code>"onclick"</code>. Kamu bisa memasang lebih dari satu listener untuk event yang sama.</p>
        <div class="callout"><span>✅</span><div><strong>Saran:</strong> untuk proyek sungguhan, utamakan <code>addEventListener()</code>. Kode lebih terpisah dari HTML, lebih mudah dirawat, dan beberapa bagian program dapat mendengarkan event yang sama.</div></div>
        <h4>Menghapus listener</h4>
        <pre class="syntax-block"><code>function saatKlik() {
  console.log("Diklik");
}

tombol.addEventListener("click", saatKlik);
tombol.removeEventListener("click", saatKlik);</code></pre>
        <p>Fungsi yang diberikan ke <code>removeEventListener()</code> harus referensi fungsi yang sama dengan yang didaftarkan. Karena itu, simpan fungsi dalam variabel atau deklarasi bernama jika suatu saat perlu dilepas.</p>
        <h4>Memahami parameter event</h4>
        <ul>
          <li><code>event.target</code>: elemen tempat event berasal.</li>
          <li><code>event.currentTarget</code>: elemen yang memasang listener saat ini.</li>
          <li><code>event.key</code>: tombol keyboard yang ditekan, untuk event keyboard.</li>
          <li><code>event.preventDefault()</code>: mencegah aksi bawaan, misalnya form melakukan reload saat submit.</li>
          <li><code>event.stopPropagation()</code>: menghentikan event agar tidak lanjut merambat ke parent.</li>
        </ul>
        <h4>Opsi addEventListener()</h4>
        <p>Argumen ketiga bersifat opsional. <code>{ once: true }</code> menjalankan listener sekali saja. <code>{ passive: true }</code> memberi tahu browser bahwa listener tidak akan memanggil <code>preventDefault()</code>, berguna untuk beberapa event sentuh/scroll. Opsi <code>capture</code> mengatur listener berjalan pada fase capture.</p>
      </div>`,
    examples: [
      makeExample("Atribut HTML: onclick", `window.sapa = function() {\n  console.log("Halo! Tombol HTML diklik.");\n};`, `Klik tombol “Sapa” di preview.`, "Atribut onclick pada HTML memanggil fungsi global window.sapa(). Cocok untuk demonstrasi, bukan pilihan utama untuk proyek besar.", `<button onclick="sapa()">Sapa</button>`),
      makeExample("Properti event: element.onclick", `const tombol = document.getElementById("tombol");\ntombol.onclick = function(event) {\n  console.log("Teks tombol: " + event.currentTarget.textContent);\n};`, `Klik tombol di preview untuk melihat teks tombol di output.`, "Menetapkan onclick baru mengganti handler onclick sebelumnya.", `<button id="tombol">Klik melalui properti onclick</button>`),
      makeExample("addEventListener() dan beberapa listener", `const tombol = document.getElementById("tombol");\ntombol.addEventListener("click", function() {\n  console.log("Listener pertama aktif");\n});\ntombol.addEventListener("click", () => {\n  console.log("Listener kedua juga aktif");\n});`, `Klik tombol. Kedua pesan akan muncul.`, "Berbeda dari properti onclick, addEventListener dapat menambahkan beberapa listener tanpa saling menimpa.", `<button id="tombol">Jalankan dua listener</button>`),
      makeExample("removeEventListener() dan opsi once", `const tombol = document.getElementById("sekali");\nfunction pesanSekali() {\n  console.log("Listener berjalan satu kali saja.");\n}\ntombol.addEventListener("click", pesanSekali, { once: true });\n\nconst tombolLepas = document.getElementById("lepas");\nfunction pesanTetap() {\n  console.log("Listener ini masih terpasang.");\n}\ntombolLepas.addEventListener("click", pesanTetap);\ndocument.getElementById("hapus-listener").addEventListener("click", () => {\n  tombolLepas.removeEventListener("click", pesanTetap);\n  console.log("Listener tombol kedua dilepas.");\n});`, `Klik tombol “Sekali” berulang kali. Pesan hanya muncul sekali.`, "Untuk menghapus listener, gunakan referensi fungsi yang sama saat menambahkan.", `<div style="display:flex;gap:6px;flex-wrap:wrap"><button id="sekali">Sekali</button><button id="lepas">Listener tetap</button><button id="hapus-listener">Lepas listener kedua</button></div>`)
    ]
  },
  {
    id: "event-categories",
    title: "Jenis-jenis event JavaScript",
    subtitle: "Mengenal event antarmuka, mouse, keyboard, form, touch, media, drag-and-drop, dan animasi.",
    content: `
      <div class="info-card">
        <h3>Catatan membaca nama event</h3>
        <p>Dalam atribut HTML atau properti event, nama biasanya ditulis dengan awalan <code>on</code>, contohnya <code>onclick</code>. Di <code>addEventListener()</code>, tulis nama event tanpa awalan tersebut, yaitu <code>"click"</code>.</p>
        <div class="callout"><span>📌</span><div>Contoh: <code>&lt;button onclick="sapa()"&gt;</code> sama jenis event-nya dengan <code>tombol.addEventListener("click", sapa)</code>. Hindari memasang dua cara sekaligus untuk aksi yang sama karena fungsi bisa terpanggil dua kali.</div></div>
        <h4>1. User interface / browser events</h4>
        <p>Event ini berhubungan dengan pemuatan dokumen, ukuran jendela, scroll, atau kegagalan resource. Event tertentu hanya muncul pada target yang sesuai.</p>
        <table class="content-table"><thead><tr><th>Atribut</th><th>Kapan terjadi dan target umum</th></tr></thead><tbody>
          <tr><td><code>onload</code></td><td>Resource seperti gambar selesai dimuat. Untuk seluruh halaman, gunakan <code>window.load</code>; untuk DOM siap lebih awal, gunakan <code>DOMContentLoaded</code>.</td></tr>
          <tr><td><code>onunload</code></td><td>Dokumen sedang ditinggalkan. Tidak andal dan sangat tidak disarankan; jangan mengandalkannya untuk menyimpan data.</td></tr>
          <tr><td><code>onresize</code></td><td>Ukuran viewport browser berubah. Pasang pada <code>window</code>; untuk ukuran elemen tertentu pertimbangkan <code>ResizeObserver</code>.</td></tr>
          <tr><td><code>onscroll</code></td><td>Dokumen atau area yang dapat discroll bergeser. Bisa sering terpicu, jadi hindari pekerjaan berat di setiap event.</td></tr>
          <tr><td><code>onerror</code></td><td>Resource gagal dimuat atau error JavaScript sinkron terjadi. Bentuk event bergantung targetnya.</td></tr>
          <tr><td><code>onabort</code></td><td>Pemuatan resource seperti gambar atau media dihentikan sebelum selesai; bukan handler umum untuk semua kejadian browser.</td></tr>
        </tbody></table>
        <h4>2. Mouse events</h4>
        <table class="content-table"><thead><tr><th>Atribut</th><th>Kegunaan</th></tr></thead><tbody>
          <tr><td><code>onclick</code></td><td>Ketika elemen diklik.</td></tr>
          <tr><td><code>ondblclick</code></td><td>Ketika elemen diklik dua kali dengan cepat.</td></tr>
          <tr><td><code>onmousedown</code></td><td>Saat tombol mouse mulai ditekan.</td></tr>
          <tr><td><code>onmousemove</code></td><td>Saat pointer mouse bergerak di atas target.</td></tr>
          <tr><td><code>onmouseover</code></td><td>Saat pointer masuk ke elemen atau salah satu turunannya.</td></tr>
          <tr><td><code>onmouseout</code></td><td>Saat pointer keluar dari elemen atau berpindah ke luar turunannya.</td></tr>
          <tr><td><code>onmouseup</code></td><td>Saat tombol mouse dilepas.</td></tr>
        </tbody></table>
        <p><b>Catatan:</b> mouse events tidak selalu cukup untuk perangkat sentuh. Untuk interaksi lintas mouse, stylus, dan sentuhan, pertimbangkan Pointer Events seperti <code>pointerdown</code>, <code>pointermove</code>, dan <code>pointerup</code>.</p>
        <h4>3. Keyboard events</h4>
        <table class="content-table"><thead><tr><th>Atribut</th><th>Kegunaan</th></tr></thead><tbody>
          <tr><td><code>onkeydown</code></td><td>Saat tombol keyboard ditekan. Cocok untuk mendeteksi tombol seperti Enter, Escape, atau ArrowDown.</td></tr>
          <tr><td><code>onkeyup</code></td><td>Saat tombol keyboard dilepas.</td></tr>
          <tr><td><code>onkeypress</code></td><td>Event lama untuk karakter yang diketik. Sudah deprecated; hindari untuk kode baru. Gunakan <code>keydown</code> atau event input sesuai kebutuhan.</td></tr>
        </tbody></table>
        <p>Biasakan membaca <code>event.key</code>, misalnya <code>"Enter"</code> atau <code>"a"</code>. Hindari <code>keyCode</code> yang sudah usang.</p>
        <h4>4. Form events</h4>
        <table class="content-table"><thead><tr><th>Atribut</th><th>Kegunaan</th></tr></thead><tbody>
          <tr><td><code>onblur</code></td><td>Elemen kehilangan fokus.</td></tr>
          <tr><td><code>onchange</code></td><td>Nilai berubah dan perubahan dianggap selesai/di-commit, misalnya pilihan dropdown diganti.</td></tr>
          <tr><td><code>onfocus</code></td><td>Elemen menerima fokus.</td></tr>
          <tr><td><code>onreset</code></td><td>Form akan di-reset oleh aksi reset.</td></tr>
          <tr><td><code>onselect</code></td><td>Teks dipilih pada input teks atau textarea; bukan event untuk memilih opsi dropdown.</td></tr>
          <tr><td><code>onsubmit</code></td><td>Form dikirim. Validasi dan <code>event.preventDefault()</code> sering digunakan untuk mengatur pengiriman.</td></tr>
        </tbody></table>
        <p>Untuk mendeteksi setiap perubahan ketikan pada input, event <code>input</code> sering lebih cocok daripada <code>change</code>.</p>
        <h4>5. Touch events</h4>
        <table class="content-table"><thead><tr><th>Event</th><th>Kegunaan</th></tr></thead><tbody>
          <tr><td><code>touchstart</code> / <code>ontouchstart</code></td><td>Jari menyentuh layar.</td></tr>
          <tr><td><code>touchmove</code> / <code>ontouchmove</code></td><td>Jari bergerak saat masih menyentuh layar.</td></tr>
          <tr><td><code>touchend</code> / <code>ontouchend</code></td><td>Sentuhan selesai atau jari diangkat. Ini kemungkinan istilah yang dimaksud dengan “touching”.</td></tr>
          <tr><td><code>touchcancel</code> / <code>ontouchcancel</code></td><td>Aktivitas sentuh dibatalkan browser atau sistem.</td></tr>
        </tbody></table>
        <div class="callout warning"><span>⚠️</span><div><strong>Meluruskan istilah:</strong> <code>touchleave</code> dan <code>touching</code> bukan nama event standar dalam Touch Events. Untuk saat pointer keluar dari area, ada <code>pointerleave</code> pada Pointer Events. Touch Events juga memiliki dukungan browser yang tidak seragam, jadi Pointer Events biasanya pilihan lebih baik untuk proyek baru.</div></div>
        <h4>6. Video dan audio events</h4>
        <p>Event media dipasang pada elemen <code>&lt;audio&gt;</code> atau <code>&lt;video&gt;</code>. Contohnya:</p>
        <table class="content-table"><thead><tr><th>Atribut</th><th>Kegunaan</th></tr></thead><tbody>
          <tr><td><code>onplay</code></td><td>Pemutaran diminta/dimulai dari keadaan jeda.</td></tr>
          <tr><td><code>oncanplay</code></td><td>Browser sudah dapat mulai memutar media, tetapi mungkin masih perlu buffering.</td></tr>
          <tr><td><code>onpause</code></td><td>Media sudah masuk keadaan jeda.</td></tr>
          <tr><td><code>oncanplaythrough</code></td><td>Browser memperkirakan data cukup untuk memutar sampai akhir tanpa buffering.</td></tr>
          <tr><td><code>onplaying</code></td><td>Media benar-benar sedang berjalan setelah menunggu atau buffering.</td></tr>
          <tr><td><code>ondurationchange</code></td><td>Durasi media berubah atau diketahui.</td></tr>
          <tr><td><code>onvolumechange</code></td><td>Volume atau status mute berubah.</td></tr>
          <tr><td><code>onended</code></td><td>Pemutaran mencapai akhir media.</td></tr>
        </tbody></table>
        <p>Istilah yang benar adalah <code>onplaying</code> dan <code>onvolumechange</code>, bukan <code>onolaying</code> atau <code>oncolumechange</code>.</p>
        <h4>7. Drag-and-drop events</h4>
        <table class="content-table"><thead><tr><th>Atribut</th><th>Kegunaan</th></tr></thead><tbody>
          <tr><td><code>ondrag</code></td><td>Selama elemen sedang diseret.</td></tr>
          <tr><td><code>ondragstart</code></td><td>Ketika proses menyeret dimulai.</td></tr>
          <tr><td><code>ondragend</code></td><td>Ketika proses menyeret berakhir.</td></tr>
          <tr><td><code>ondragenter</code></td><td>Elemen yang diseret memasuki area target.</td></tr>
          <tr><td><code>ondragleave</code></td><td>Elemen yang diseret meninggalkan area target.</td></tr>
          <tr><td><code>ondragover</code></td><td>Elemen yang diseret berada di atas target. Panggil <code>event.preventDefault()</code> agar target dapat menerima drop.</td></tr>
          <tr><td><code>ondrop</code></td><td>Elemen dilepaskan pada target yang menerima drop.</td></tr>
        </tbody></table>
        <h4>8. CSS animation events</h4>
        <table class="content-table"><thead><tr><th>Atribut</th><th>Kegunaan</th></tr></thead><tbody>
          <tr><td><code>onanimationstart</code></td><td>Animasi CSS dimulai.</td></tr>
          <tr><td><code>onanimationend</code></td><td>Animasi CSS selesai secara normal.</td></tr>
          <tr><td><code>onanimationcancel</code></td><td>Animasi CSS dibatalkan sebelum selesai. Dukungan browser lama mungkin belum tersedia.</td></tr>
          <tr><td><code>onanimationiteration</code></td><td>Satu putaran animasi selesai dan putaran berikutnya dimulai.</td></tr>
        </tbody></table>
        <p>Ejaan yang benar adalah <code>animationiteration</code>, bukan <code>animationinteration</code>. Event ini berbeda dari transisi CSS; transisi memiliki event tersendiri seperti <code>transitionend</code>.</p>
        <div class="callout"><span>🧠</span><div><strong>Cara menghafal:</strong> kenali kapan event terjadi, elemen mana yang menjadi target, lalu tulis nama event tanpa awalan <code>on</code> ketika memakai <code>addEventListener()</code>.</div></div>
        <h4>Dokumentasi resmi untuk belajar lebih lanjut</h4>
        <ul class="resource-links">
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener" target="_blank" rel="noopener">MDN — addEventListener()</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Event" target="_blank" rel="noopener">MDN — Event dan event bubbling</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Touch_events" target="_blank" rel="noopener">MDN — Touch Events</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement" target="_blank" rel="noopener">MDN — Audio dan Video events</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Building_and_updating_the_DOM_tree" target="_blank" rel="noopener">MDN — Membuat dan mengubah DOM</a></li>
        </ul>
      </div>`,
    examples: [
      makeExample("UI event: load, resize, dan scroll", `window.addEventListener("load", () => {\n  console.log("Halaman/frame sudah selesai dimuat.");\n});\nwindow.addEventListener("resize", () => {\n  console.log("Ukuran viewport berubah: " + window.innerWidth + "px");\n});\nconst area = document.getElementById("area-scroll");\narea.addEventListener("scroll", () => {\n  document.getElementById("status-scroll").textContent = "Posisi scroll: " + area.scrollTop;\n});\nconsole.log("Coba resize area preview atau scroll kotaknya.");`, `Event load muncul ketika frame selesai dimuat. Scroll mengubah nilai status. Resize jendela preview dapat memunculkan log resize.`, "resize modern diterima oleh window. Untuk scroll yang sangat sering, jaga handler tetap ringan.", `<p>Ubah ukuran lebar preview bila memungkinkan, lalu scroll kotak berikut:</p><div id="area-scroll" style="height:100px;overflow:auto;border:1px solid #9aa8b8;padding:8px"><p>Bagian atas kotak.</p><p style="margin-top:50px">Gulir terus...</p><p style="margin-top:50px">Bagian bawah.</p></div><p id="status-scroll">Posisi scroll: 0</p>`),
      makeExample("Mouse events: klik, tekan, gerak, dan hover", `const area = document.getElementById("mouse-area");\narea.addEventListener("click", () => console.log("click: area diklik"));\narea.addEventListener("dblclick", () => console.log("dblclick: klik dua kali"));\narea.addEventListener("mousedown", () => console.log("mousedown: tombol mulai ditekan"));\narea.addEventListener("mouseup", () => console.log("mouseup: tombol dilepas"));\narea.addEventListener("mousemove", () => {\n  document.getElementById("mouse-status").textContent = "Pointer sedang bergerak";\n});\narea.addEventListener("mouseover", () => console.log("mouseover: pointer masuk"));\narea.addEventListener("mouseout", () => console.log("mouseout: pointer keluar"));`, `Coba klik, klik dua kali, tekan dan lepaskan, lalu gerakkan pointer pada area preview.`, "mousemove bisa terpicu sangat sering. Jangan melakukan proses berat di setiap gerakan.", `<div id="mouse-area" style="padding:30px 12px;background:#e9f1ff;color:#18365b;border:2px dashed #5485c5;border-radius:10px;text-align:center;user-select:none">Arahkan pointer dan klik di sini</div><p id="mouse-status">Menunggu gerakan pointer.</p>`),
      makeExample("Keyboard events: keydown dan keyup", `const input = document.getElementById("teks-keyboard");\ninput.addEventListener("keydown", (event) => {\n  console.log("keydown: " + event.key);\n});\ninput.addEventListener("keyup", (event) => {\n  console.log("keyup: " + event.key);\n});`, `Klik kolom pada preview, lalu tekan dan lepaskan beberapa tombol.`, "event.key memberi nama tombol. onkeypress deprecated, jadi gunakan keydown/keyup untuk latihan baru.", `<label for="teks-keyboard">Coba ketik di sini:</label><input id="teks-keyboard" style="display:block;width:100%;padding:10px;margin-top:8px" placeholder="Tekan tombol keyboard">`),
      makeExample("Form events: focus, blur, change, select, reset, submit", `const form = document.getElementById("form-demo");\nconst nama = document.getElementById("nama-form");\nnama.addEventListener("focus", () => console.log("focus: kolom aktif"));\nnama.addEventListener("blur", () => console.log("blur: kolom kehilangan fokus"));\nnama.addEventListener("select", () => console.log("select: teks pada kolom dipilih"));\ndocument.getElementById("pilihan-form").addEventListener("change", (event) => {\n  console.log("change: pilihan = " + event.target.value);\n});\nform.addEventListener("reset", () => console.log("reset: form direset"));\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  console.log("submit: " + nama.value);\n});`, `Coba fokuskan input, pilih teks, ubah pilihan, lalu tekan Kirim atau Reset.`, "preventDefault() mencegah halaman preview reload ketika form dikirim.", `<form id="form-demo"><label for="nama-form">Nama:</label><input id="nama-form" required style="display:block;width:100%;padding:8px;margin:5px 0 10px" value="Ayu"><label for="pilihan-form">Pilihan:</label><select id="pilihan-form" style="display:block;margin:5px 0 10px"><option value="HTML">HTML</option><option value="CSS">CSS</option><option value="JavaScript">JavaScript</option></select><button type="submit">Kirim</button> <button type="reset">Reset</button></form>`),
      makeExample("Touch events: sentuh, geser, dan angkat", `const area = document.getElementById("touch-area");\narea.addEventListener("touchstart", () => console.log("touchstart: jari menyentuh layar"), { passive: true });\narea.addEventListener("touchmove", () => {\n  document.getElementById("touch-status").textContent = "Jari sedang bergerak";\n}, { passive: true });\narea.addEventListener("touchend", () => console.log("touchend: sentuhan selesai"));\narea.addEventListener("touchcancel", () => console.log("touchcancel: sentuhan dibatalkan"));`, `Coba sentuh lalu geser area pada perangkat layar sentuh.`, "Touch Events bisa tidak tersedia/berbeda pada sebagian browser. Untuk aplikasi lintas input, pelajari Pointer Events.", `<div id="touch-area" style="min-height:130px;display:grid;place-items:center;padding:20px;border:2px dashed #4e87b9;border-radius:12px;background:#e6f6ff;color:#17415c;touch-action:pan-y">Sentuh dan geser area ini</div><p id="touch-status">Menunggu sentuhan...</p>`),
      makeExample("Media events: praktik dengan video yang disediakan", `const media = document.getElementById("media-demo");
const status = document.getElementById("media-status");
["loadstart", "loadedmetadata", "loadeddata", "canplay", "canplaythrough", "play", "playing", "pause", "waiting", "durationchange", "volumechange", "ended", "error"].forEach((namaEvent) => {
  media.addEventListener(namaEvent, () => {
    console.log("Media event: " + namaEvent);
    status.textContent = "Event terakhir: " + namaEvent;
  });
});
media.addEventListener("timeupdate", () => {
  status.textContent = "Waktu: " + media.currentTime.toFixed(1) + " detik";
});
console.log("Video siap dicoba. Tekan Play, Pause, ubah volume, atau geser timeline.");`, `Video contoh sudah dipasang dari folder media/video.mp4. Tekan Play, Pause, geser timeline, dan ubah volume untuk memicu event.`, "File video yang kamu kirim disimpan sebagai media/video.mp4. Pastikan folder media tetap satu tingkat dengan index.html. canplaythrough adalah perkiraan browser, bukan jaminan mutlak bebas buffering.", `<video id="media-demo" controls preload="metadata" playsinline style="display:block;width:100%;max-height:320px;background:#111;border-radius:10px"><source src="media/video.mp4" type="video/mp4">Browser kamu tidak mendukung video MP4.</video><p id="media-status" aria-live="polite">Status: menunggu video dimuat...</p><p><small>Gunakan kontrol video untuk mencoba event play, pause, volumechange, timeupdate, dan ended.</small></p>`),
      makeExample("Drag and drop: seret elemen ke kotak", `const benda = document.getElementById("benda");\nconst tujuan = document.getElementById("tujuan");\nbenda.addEventListener("dragstart", (event) => {\n  event.dataTransfer.setData("text/plain", "Belajar DOM");\n  console.log("dragstart: mulai menyeret");\n});\nbenda.addEventListener("drag", () => {});\nbenda.addEventListener("dragend", () => console.log("dragend: selesai menyeret"));\ntujuan.addEventListener("dragenter", () => console.log("dragenter: masuk area tujuan"));\ntujuan.addEventListener("dragleave", () => console.log("dragleave: keluar area tujuan"));\ntujuan.addEventListener("dragover", (event) => event.preventDefault());\ntujuan.addEventListener("drop", (event) => {\n  event.preventDefault();\n  const data = event.dataTransfer.getData("text/plain");\n  tujuan.textContent = "Berhasil menerima: " + data;\n  console.log("drop: " + data);\n});`, `Seret kartu ke kotak tujuan pada preview.`, "Sangat penting: dragover harus memanggil preventDefault() agar elemen dapat menerima drop.", `<div id="benda" draggable="true" style="display:inline-block;padding:12px 16px;border-radius:9px;background:#d9eaff;color:#173b60;border:1px solid #78a7d7;margin-bottom:14px;cursor:grab">Seret aku</div><div id="tujuan" style="min-height:100px;display:grid;place-items:center;padding:12px;border:2px dashed #6c9b72;border-radius:10px;background:#eaf7ec;color:#20512d">Lepaskan di sini</div>`),
      makeExample("Animation events: start, iteration, end, cancel", `const kotak = document.getElementById("kotak-animasi");\nconst mulai = document.getElementById("mulai-animasi");\nconst batal = document.getElementById("batal-animasi");\nlet putaran = 0;\nkotak.addEventListener("animationstart", () => console.log("animationstart: animasi dimulai"));\nkotak.addEventListener("animationiteration", () => {\n  putaran++;\n  console.log("animationiteration: putaran " + putaran);\n});\nkotak.addEventListener("animationend", () => console.log("animationend: animasi selesai"));\nkotak.addEventListener("animationcancel", () => console.log("animationcancel: animasi dibatalkan"));\nmulai.addEventListener("click", () => {\n  kotak.classList.remove("bergerak");\n  void kotak.offsetWidth;\n  putaran = 0;\n  kotak.classList.add("bergerak");\n});\nbatal.addEventListener("click", () => {\n  kotak.style.animation = "none";\n  console.log("Animasi dihentikan. Dukungan animationcancel bergantung browser.");\n});`, `Tekan Mulai animasi untuk melihat urutan event. Tekan Batalkan saat animasi berjalan untuk mencoba pembatalan.`, "animationiteration muncul di antara putaran; jika hanya satu putaran, event ini tidak muncul. animationcancel belum tersedia di browser lama.", `<style>@keyframes demo-bergerak{0%{transform:translateX(0);background:#c5e6ff}50%{transform:translateX(110px);background:#a8e4bf}100%{transform:translateX(0);background:#c5e6ff}}#kotak-animasi{width:58px;height:42px;border-radius:9px;margin:8px 0 16px}#kotak-animasi.bergerak{animation:demo-bergerak .65s ease-in-out 2}</style><div id="kotak-animasi"></div><button id="mulai-animasi">Mulai animasi</button> <button id="batal-animasi">Batalkan</button>`)
    ]
  }
];

const nav = document.getElementById("lessonNav");
const lessonsRoot = document.getElementById("lessonsRoot");
const roadmapGrid = document.getElementById("roadmapGrid");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const toast = document.getElementById("toast");
let toastTimer;
const completed = new Set(JSON.parse(localStorage.getItem("js-course-completed") || "[]"));

function escapeHTML(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1900);
}

function updateProgress() {
  const percent = Math.round((completed.size / lessons.length) * 100);
  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${percent}%`;
  document.querySelectorAll(".complete-button").forEach(button => {
    const isDone = completed.has(button.dataset.lessonId);
    button.classList.toggle("done", isDone);
    button.innerHTML = isDone ? "✓ Sudah dipahami" : "○ Tandai sudah dipahami";
  });
}

function renderNavigation() {
  const countLabel = document.getElementById("lessonCount");
  const heroCount = document.getElementById("heroLessonCount");
  if (countLabel) countLabel.textContent = `${lessons.length} PELAJARAN`;
  if (heroCount) heroCount.textContent = `${lessons.length} bab`;
  nav.innerHTML = lessons.map((lesson, index) => `
    <a href="#${lesson.id}" data-nav-id="${lesson.id}">
      <span class="nav-number">${String(index + 1).padStart(2, "0")}</span>
      <span>${escapeHTML(lesson.title)}</span>
    </a>`).join("");
  roadmapGrid.innerHTML = lessons.map((lesson, index) => `
    <a class="roadmap-card" href="#${lesson.id}">
      <span class="roadmap-num">${String(index + 1).padStart(2, "0")}</span>
      <span><strong>${escapeHTML(lesson.title)}</strong><small>${escapeHTML(lesson.subtitle)}</small></span>
    </a>`).join("");
}

function renderExample(example, lessonIndex, exampleIndex) {
  const id = `example-${lessonIndex}-${exampleIndex}`;
  const frameClass = "demo-frame";
  return `
    <article class="example-card" data-example-card="${id}">
      <div class="example-top"><strong>${escapeHTML(example.title)}</strong><span class="example-tag">CONTOH ${String(exampleIndex + 1).padStart(2, "0")}</span></div>
      <div class="code-wrap"><pre><code>${escapeHTML(example.code)}</code></pre>
        <div class="code-toolbar"><button class="mini-button copy-button" type="button" data-copy-id="${id}">Salin kode</button><button class="mini-button run" type="button" data-run-id="${id}">▶ Jalankan</button></div>
      </div>
      <div class="output-label"><span>HASIL YANG DIHARAPKAN</span><span>OUTPUT</span></div>
      <div class="output-content" data-output="${id}">${escapeHTML(example.output)}</div>
      ${example.note ? `<div class="example-note">${escapeHTML(example.note)}</div>` : ""}
      <iframe class="${frameClass}" title="Preview ${escapeHTML(example.title)}" sandbox="allow-scripts" data-frame="${id}" hidden></iframe>
      <script type="application/json" data-example-data="${id}">${JSON.stringify({ code: example.code, demoHtml: example.demoHtml })}</script>
    </article>`;
}

function renderLessons() {
  lessonsRoot.innerHTML = lessons.map((lesson, index) => `
    <section class="lesson-section" id="${lesson.id}" data-lesson-section="${lesson.id}">
      <header class="lesson-header"><div class="lesson-index">${String(index + 1).padStart(2, "0")}</div><div><h2>${escapeHTML(lesson.title)}</h2><p>${escapeHTML(lesson.subtitle)}</p></div></header>
      <div class="lesson-body">${lesson.content}
        <div class="examples-grid">${lesson.examples.map((example, exampleIndex) => renderExample(example, index, exampleIndex)).join("")}</div>
      </div>
      <div class="lesson-complete"><button class="complete-button ${completed.has(lesson.id) ? "done" : ""}" type="button" data-lesson-id="${lesson.id}">${completed.has(lesson.id) ? "✓ Sudah dipahami" : "○ Tandai sudah dipahami"}</button></div>
    </section>`).join("");
  updateProgress();
}

function getExampleData(id) {
  const script = document.querySelector(`[data-example-data="${id}"]`);
  if (!script) return null;
  try { return JSON.parse(script.textContent); } catch { return null; }
}

function formatSandboxValue(value) {
  if (typeof value === "string") return value;
  if (typeof value === "undefined") return "undefined";
  try { return JSON.stringify(value); } catch { return String(value); }
}

function buildSandboxDocument(id, code, demoHtml) {
  const safeCode = JSON.stringify(code).replaceAll("</script", "<\\/script");
  const safeDemo = String(demoHtml || "<p style='color:#667085;font:13px sans-serif'>Contoh ini tidak mengubah tampilan HTML. Lihat bagian output di halaman.</p>").replaceAll("</script", "<\\/script");
  const safeId = JSON.stringify(id);
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0;padding:14px;font:13px/1.55 Arial,sans-serif;color:#263445;background:#fff}button,input,select{font:inherit}button{padding:7px 10px;border:1px solid #ccd5e0;border-radius:7px;background:#f6f8fb;color:#203047;cursor:pointer}input,select{border:1px solid #ccd5e0;border-radius:6px;color:#203047;box-sizing:border-box}#demo{min-height:20px}p{line-height:1.5}</style></head><body><div id="demo">${safeDemo}</div><script>
    (function(){
      const id = ${safeId};
      const logs = []; const dialogs = []; const writes = [];
      let error = '';
      const show = value => {
        if (typeof value === 'string') return value;
        if (typeof value === 'undefined') return 'undefined';
        try { return JSON.stringify(value); } catch(e) { return String(value); }
      };
      const send = () => parent.postMessage({ type: 'js-course-result', id, logs: [...logs], dialogs: [...dialogs], writes: [...writes], error }, '*');
      console.log = (...args) => { logs.push(args.map(show).join(' ')); send(); };
      console.info = (...args) => { logs.push(args.map(show).join(' ')); send(); };
      console.warn = (...args) => { logs.push('Warning: ' + args.map(show).join(' ')); send(); };
      console.error = (...args) => { logs.push('Error: ' + args.map(show).join(' ')); send(); };
      window.alert = message => { dialogs.push(String(message)); send(); };
      document.write = (...args) => { writes.push(args.join('')); send(); };
      const userCode = ${safeCode};
      try { new Function(userCode)(); } catch (err) { error = err.name + ': ' + err.message; }
      send();
    })();
  </script></body></html>`;
}
function runExample(id) {
  const data = getExampleData(id);
  if (!data) return;
  const card = document.querySelector(`[data-example-card="${id}"]`);
  const frame = card.querySelector(`[data-frame="${id}"]`);
  const output = card.querySelector(`[data-output="${id}"]`);
  output.textContent = "Menjalankan contoh…";
  frame.srcdoc = buildSandboxDocument(id, data.code, data.demoHtml);
  if (data.demoHtml) { frame.hidden = false; frame.classList.add("visible"); }
}

window.addEventListener("message", event => {
  const result = event.data;
  if (!result || result.type !== "js-course-result" || typeof result.id !== "string") return;
  const card = document.querySelector(`[data-example-card="${result.id}"]`);
  if (!card) return;
  const frame = card.querySelector(`[data-frame="${result.id}"]`);
  if (!frame || event.source !== frame.contentWindow) return;
  const output = card.querySelector(`[data-output="${result.id}"]`);
  if (!output) return;
  const lines = [];
  if (result.logs?.length) lines.push(...result.logs);
  if (result.dialogs?.length) result.dialogs.forEach(message => lines.push(`[alert] ${message}`));
  if (result.writes?.length) result.writes.forEach(message => lines.push(`[document.write] ${message.replace(/<[^>]*>/g, "")}`));
  if (result.error) lines.push(`[Error] ${result.error}`);
  output.textContent = lines.length ? lines.join("\n") : "Kode berhasil dijalankan. Tidak ada output Console.";
});

document.addEventListener("click", async event => {
  const runButton = event.target.closest("[data-run-id]");
  if (runButton) {
    runExample(runButton.dataset.runId);
    return;
  }
  const copyButton = event.target.closest("[data-copy-id]");
  if (copyButton) {
    const data = getExampleData(copyButton.dataset.copyId);
    if (!data) return;
    try {
      await navigator.clipboard.writeText(data.code);
      showToast("Kode berhasil disalin!");
    } catch {
      const area = document.createElement("textarea");
      area.value = data.code;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      showToast("Kode disalin.");
    }
    return;
  }
  const completeButton = event.target.closest("[data-lesson-id]");
  if (completeButton) {
    const id = completeButton.dataset.lessonId;
    if (completed.has(id)) completed.delete(id); else completed.add(id);
    localStorage.setItem("js-course-completed", JSON.stringify([...completed]));
    updateProgress();
    showToast(completed.has(id) ? "Materi ditandai selesai." : "Tanda selesai dihapus.");
  }
});

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
function searchLessons(query) {
  const q = query.trim().toLowerCase();
  if (!q) { searchResults.hidden = true; searchResults.innerHTML = ""; return; }
  const matches = lessons.map(lesson => ({ ...lesson, haystack: `${lesson.title} ${lesson.subtitle} ${lesson.content} ${lesson.examples.map(e => `${e.title} ${e.code} ${e.note}`).join(" ")}`.toLowerCase() }))
    .filter(lesson => lesson.haystack.includes(q));
  searchResults.innerHTML = matches.length ? matches.map(lesson => `<a class="search-result" href="#${lesson.id}"><strong>${escapeHTML(lesson.title)}</strong><small>${escapeHTML(lesson.subtitle)}</small></a>`).join("") : `<div class="no-results">Materi untuk “${escapeHTML(query)}” belum ditemukan.</div>`;
  searchResults.hidden = false;
}
searchInput.addEventListener("input", () => searchLessons(searchInput.value));
searchInput.addEventListener("keydown", event => { if (event.key === "Escape") { searchInput.value = ""; searchResults.hidden = true; } if (event.key === "Enter") { const first = searchResults.querySelector("a"); if (first) { first.click(); searchResults.hidden = true; } } });
document.addEventListener("click", event => { if (!event.target.closest(".search-wrap") && !event.target.closest(".search-results")) searchResults.hidden = true; });
document.addEventListener("keydown", event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); searchInput.focus(); } });

const themeButton = document.getElementById("themeButton");
const savedTheme = localStorage.getItem("js-course-theme");
if (savedTheme === "light") document.documentElement.dataset.theme = "light";
themeButton.addEventListener("click", () => {
  const light = document.documentElement.dataset.theme !== "light";
  if (light) document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  localStorage.setItem("js-course-theme", light ? "light" : "dark");
});

const sidebar = document.getElementById("sidebar");
document.getElementById("menuButton").addEventListener("click", () => sidebar.classList.toggle("open"));
nav.addEventListener("click", event => { if (event.target.closest("a")) sidebar.classList.remove("open"); });

function updateActiveNavigation() {
  const sections = [...document.querySelectorAll("[data-lesson-section]")];
  const marker = window.scrollY + 125;
  let active = sections[0];
  sections.forEach(section => { if (section.offsetTop <= marker) active = section; });
  if (!active) return;
  document.querySelectorAll("[data-nav-id]").forEach(link => link.classList.toggle("active", link.dataset.navId === active.id));
  document.getElementById("currentCrumb").textContent = lessons.find(item => item.id === active.id)?.title || "JavaScript";
}
window.addEventListener("scroll", updateActiveNavigation, { passive: true });

renderNavigation();
renderLessons();
updateActiveNavigation();
