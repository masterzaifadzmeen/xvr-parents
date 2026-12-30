// DATA KALENDAR. Dipakai oleh dashboard dan kalendar, jadi ubah di sini sahaja.
// Format tarikh: "BB-HH" (bulan-hari), semuanya tahun 2027. Contoh: "01-16" = 16 Januari.
window.KALENDAR=(()=>{

// PULANG BERMALAM
// [tarikh balik, mula cuti, akhir cuti, W = wajib / P = pilihan, nota]
const PB=[
["01-21","01-22","01-24","W","Thaipusam"],
["02-04","02-05","02-14","W","Tahun Baru Cina"],
["02-19","02-20","02-21","P","Ramadan"],
["02-26","02-27","02-28","P","Ramadan"],
["03-05","03-06","03-14","W","Cuti Penggal 1 / Hari Raya Aidilfitri"],
["03-26","03-27","03-28","P","Mesyuarat Agung PIBG (26 Mac)"],
["04-02","04-03","04-04","P","Minggu 1"],
["04-16","04-17","04-18","W","Minggu 3"],
["05-14","05-15","06-07","W","Cuti Pertengahan Tahun / Aidiladha"],
["07-02","07-03","07-04","P","Minggu 1"],
["07-16","07-17","07-18","W","Minggu 3"],
["08-13","08-14","08-16","W","Cuti gantian Maulidur Rasul"],
["08-27","08-28","09-05","W","Cuti Penggal 2"],
["09-17","09-18","09-19","P","Minggu 3"],
["10-01","10-02","10-03","P","Minggu 1"],
["10-15","10-16","10-17","P","Minggu 3"],
["10-26","10-27","10-31","W","Deepavali"],
["11-19","11-20","11-21","P","Minggu 3"],
["12-03","12-04","12-31","W","Pulang akhir tahun, Tingkatan 1-4"]];

// NOTA TARIKH KEMBALI (belum disahkan sekolah). Buang baris bila sekolah dah sahkan.
// [mula, akhir, nota]
const NOTA=[
["06-07","06-08","Tarikh kembali: tunggu pengesahan sekolah"],
["12-03","12-31","Tarikh kembali ke asrama belum dimaklumkan"]];

// CUTI SEKOLAH DAN CUTI UMUM
// [mula, akhir, jenis, nama] cuti KPM Kumpulan B dan cuti umum Selangor
const CUTI=[
["01-01","01-03","Cuti","Cuti sebelum sekolah dibuka 4 Januari"],
["01-01","01-01","Umum","Tahun Baharu"],
["01-22","01-22","Umum","Thaipusam"],
["02-05","02-05","KPM","Cuti tambahan Tahun Baru Cina"],
["02-06","02-07","Umum","Tahun Baru Cina"],
["02-08","02-08","Umum","Cuti ganti Tahun Baru Cina"],
["02-09","02-12","KPM","Cuti tambahan Tahun Baru Cina"],
["02-24","02-24","Umum","Nuzul Al-Quran"],
["03-06","03-14","KPM","Cuti Penggal 1"],
["03-10","03-11","Umum","Hari Raya Aidilfitri"],
["05-01","05-01","Umum","Hari Pekerja"],
["05-17","05-17","Umum","Hari Raya Aidiladha"],
["05-18","05-19","KPM","Cuti tambahan Aidiladha"],
["05-20","05-20","Umum","Hari Wesak"],
["05-21","05-21","KPM","Cuti tambahan Hari Wesak"],
["05-22","06-06","KPM","Cuti Pertengahan Tahun"],
["06-06","06-06","Umum","Awal Muharam"],
["06-07","06-07","Umum","Hari Keputeraan Yang di-Pertuan Agong"],
["06-08","06-08","Umum","Cuti ganti Awal Muharam (jangkaan)"],
["08-15","08-15","Umum","Maulidur Rasul"],
["08-16","08-16","Umum","Cuti ganti Maulidur Rasul"],
["08-28","09-05","KPM","Cuti Penggal 2"],
["08-31","08-31","Umum","Hari Kebangsaan"],
["09-16","09-16","Umum","Hari Malaysia"],
["10-27","10-27","KPM","Cuti tambahan Deepavali"],
["10-28","10-28","Umum","Deepavali"],
["10-29","10-29","KPM","Cuti tambahan Deepavali"],
["12-04","12-31","KPM","Cuti Akhir Persekolahan"],
["12-11","12-11","Umum","Hari Keputeraan Sultan Selangor"],
["12-25","12-25","Umum","Hari Krismas"]];

// SAMBUTAN HARI LAHIR: tarikh -> [label, suku]
const HARI_LAHIR={"01-16":["Q1","Suku pertama"],"05-08":["Q2","Suku kedua"],"08-07":["Q3","Suku ketiga"],"11-06":["Q4","Suku keempat"]};
const NAMA_HARI_LAHIR="Sambutan Hari Lahir EXAVIOUR";

// BACAAN YASIN: senarai tarikh
const YASIN=["01-29","03-19","04-30","06-25","07-23","08-20","09-24","10-22","11-26"];
const NAMA_YASIN="Bacaan Yasin";

// MEETING ONLINE: tarikh -> [nama, nota]
const MEETING={"01-08":["Meeting XVR Parents","Online. Masa akan dimaklumkan"]};

const MASUK="01-03"; // hari masuk asrama; lawatan bermula hujung minggu berikutnya
const TAMAT="12-04"; // hari terakhir lawatan

return{PB,CUTI,NOTA,HARI_LAHIR,NAMA_HARI_LAHIR,YASIN,NAMA_YASIN,MEETING,MASUK,TAMAT};
})();
