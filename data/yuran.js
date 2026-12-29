// DATA YURAN DAN AKAUN. Dipakai oleh checklist yuran dan dashboard.
// AMARAN: nombor akaun di sini dilihat dan disalin oleh ibu bapa untuk membuat bayaran.
// Setiap perubahan mesti disemak dengan surat rasmi sekolah oleh sekurang-kurangnya dua orang.
window.DATA_YURAN=(()=>{

// [subjek][bahasa] = [lelaki, perempuan]
const KOPERASI=[[[342,430],[342,430],[331,419],[331,419]],[[340,428],[340,428],[329,417],[329,417]]];
// [gaji] = ansuran 1, 2, 3
const MAKAN=[[264,309,261],[88,103,87]];
// Yuran yang sama untuk semua murid
const TETAP={majalah:15,pibg:150,pkkbt:290};

// Butiran akaun rasmi, ikut id yuran: {bank,nama,no,ruj,nota}. Kosong = belum ada.
const ASRAMA=(bulan,akhir)=>({bank:'Bank Muamalat Malaysia Berhad',nama:'SBP INTEGRASI RAWANG ASRAMA',no:'1201 0000 360 713',ruj:'Nama anak dan kelas',nota:'Bayar secara pindahan bank, tunai di kaunter Bank Muamalat, atau kepada Guru Tingkatan.\n\nAnsuran ini untuk '+bulan+'. Tarikh akhir pada 2026: '+akhir+'. Tarikh 2027 ikut makluman sekolah.'});
const PIBG={bank:'Bank Kerjasama Rakyat (Bank Rakyat)',nama:'PIBG SBPI Rawang',no:'1101536575',ruj:'PIBG (Nama Anak &amp; Kelas)',nota:'Akaun ini untuk PIBG sahaja. Yuran PKKBT dibayar berasingan, bukan ke akaun ini.'};
const BULAN={makan1:'Januari – April',makan2:'Mei – Ogos',makan3:'September – Disember'};
const KE={makan1:ASRAMA(BULAN.makan1,'30 April'),makan2:ASRAMA(BULAN.makan2,'31 Ogos'),makan3:ASRAMA(BULAN.makan3,'1 Disember'),koperasi:{bank:'Bank Rakyat',nama:'KOPERASI SEKOLAH BERASRAMA PENUH INTEGRASI RAWANG BERHAD',no:'1102067436',ruj:'Ref 1: Nama Anak (Kelas)<br>Ref 2: KOPINTAR 2026',nota:'Bayar melalui perbankan Internet atau mesin deposit tunai (CDM). Slip bayaran perlu dihantar dalam Google Form.\n\nBoleh bayar penuh atau ansuran. Tarikh pada 2026:\nPenuh / Ansuran 1: sebelum 31 Mac\nAnsuran 2: sebelum 31 Mei\nAnsuran 3: sebelum 31 Julai\nAnsuran 4: sebelum 30 September\n\nPenerima biasiswa boleh bayar selepas wang biasiswa diterima.\n\nTarikh dan Ref 2 untuk 2027 ikut makluman sekolah.'},majalah:{bank:'Bank Muamalat Malaysia Berhad',nama:'Akaun SUWA SBPI Rawang',no:'1201 0000 361 716',ruj:'Yuran Majalah (Nama Anak)',nota:'Akaun ini berbeza daripada akaun yuran makan asrama. Semak nombor sebelum bayar.'},pibg:PIBG,pkkbt:''};

// Peringatan yuran di dashboard, ikut bulan (0 = Januari, 4 = Mei, 8 = September)
const IKUT_BULAN={0:[["makan","Makan asrama","Ansuran 1"],["kop","Koperasi"],["maj","Majalah"]],4:[["makan","Makan asrama","Ansuran 2"],["pibg","PIBG"]],8:[["makan","Makan asrama","Ansuran 3"]]};

return{KOPERASI,MAKAN,TETAP,BULAN,KE,IKUT_BULAN};
})();
