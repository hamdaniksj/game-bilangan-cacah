// Bank soal Misi Pecahan: 50 tantangan tetap agar materi dapat dipelajari ulang dengan urutan yang konsisten.

export type QuestionKind = "Penjumlahan" | "Pengurangan" | "Urutan pecahan";

export type Question = {
  id: string;
  kind: QuestionKind;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
  difficulty: string;
};

const question = (
  id: number,
  kind: QuestionKind,
  prompt: string,
  options: string[],
  answer: string,
  explanation: string,
  difficulty: string,
): Question => ({
  id: `pecahan-${id}`,
  kind,
  prompt,
  options,
  answer,
  explanation,
  difficulty,
});

export const FRACTION_QUESTIONS: Question[] = [
  question(1, "Penjumlahan", "Hitung hasil: 1/4 + 2/4 = …", ["2/4", "3/4", "4/4", "5/4"], "3/4", "Penyebutnya sama, jadi jumlahkan pembilang: 1 + 2 = 3. Hasilnya 3/4.", "Pecahan biasa · penyebut sama"),
  question(2, "Penjumlahan", "Hitung hasil: 2/3 + 1/6 = …", ["4/6", "5/6", "1 1/6", "2/3"], "5/6", "Samakan penyebut menjadi 6. Jadi 2/3 = 4/6, lalu 4/6 + 1/6 = 5/6.", "Pecahan biasa · samakan penyebut"),
  question(3, "Penjumlahan", "Hitung hasil: 3/5 + 1/10 = …", ["6/10", "7/10", "8/10", "4/5"], "7/10", "3/5 = 6/10. Kemudian 6/10 + 1/10 = 7/10.", "Pecahan biasa · samakan penyebut"),
  question(4, "Penjumlahan", "Hitung hasil: 1/2 + 3/8 = …", ["5/8", "6/8", "7/8", "1"], "7/8", "1/2 = 4/8, sehingga 4/8 + 3/8 = 7/8.", "Pecahan biasa · samakan penyebut"),
  question(5, "Penjumlahan", "Hitung hasil: 5/6 + 1/3 = …", ["1", "1 1/6", "1 1/3", "5/6"], "1 1/6", "1/3 = 2/6. Jadi 5/6 + 2/6 = 7/6 = 1 1/6.", "Pecahan biasa · ubah ke campuran"),
  question(6, "Penjumlahan", "Hitung hasil: 1 2/5 + 3/5 = …", ["1 4/5", "2", "2 1/5", "1 3/5"], "2", "Bagian pecahan 2/5 + 3/5 = 5/5 = 1. Jadi 1 + 1 = 2.", "Pecahan campuran · menyimpan 1"),
  question(7, "Penjumlahan", "Hitung hasil: 2 1/3 + 1 1/6 = …", ["3 1/6", "3 1/2", "3 2/3", "4"], "3 1/2", "1/3 = 2/6. Jumlah pecahan 2/6 + 1/6 = 3/6 = 1/2, lalu bagian bulat 2 + 1 = 3.", "Pecahan campuran · penyebut berbeda"),
  question(8, "Penjumlahan", "Hitung hasil: 3/4 + 2 1/2 = …", ["2 3/4", "3", "3 1/4", "3 1/2"], "3 1/4", "2 1/2 = 2 + 2/4. Jadi 3/4 + 2 2/4 = 3 1/4.", "Pecahan campuran · gabungan"),
  question(9, "Penjumlahan", "Hitung hasil: 4/7 + 2/7 = …", ["5/7", "6/7", "1", "4/7"], "6/7", "Penyebut sama, jumlahkan pembilang: 4 + 2 = 6. Hasilnya 6/7.", "Pecahan biasa · penyebut sama"),
  question(10, "Penjumlahan", "Hitung hasil: 2/9 + 5/6 = …", ["1 1/9", "1 1/18", "1 5/18", "17/18"], "1 1/18", "KPK 9 dan 6 adalah 18. 2/9 = 4/18 dan 5/6 = 15/18, jadi 19/18 = 1 1/18.", "Pecahan biasa · KPK"),
  question(11, "Penjumlahan", "Hitung hasil: 7/8 + 1/4 = …", ["1", "1 1/8", "1 1/4", "7/8"], "1 1/8", "1/4 = 2/8. Jadi 7/8 + 2/8 = 9/8 = 1 1/8.", "Pecahan biasa · ubah ke campuran"),
  question(12, "Penjumlahan", "Hitung hasil: 1 3/4 + 2/3 = …", ["2 1/4", "2 5/12", "2 7/12", "3 1/12"], "2 5/12", "3/4 = 9/12 dan 2/3 = 8/12. Jumlahnya 17/12 = 1 5/12, lalu ditambah 1 menjadi 2 5/12.", "Pecahan campuran · KPK"),
  question(13, "Penjumlahan", "Hitung hasil: 5/12 + 7/18 = …", ["27/36", "29/36", "31/36", "11/12"], "29/36", "KPK 12 dan 18 adalah 36. 5/12 = 15/36 dan 7/18 = 14/36, jadi 29/36.", "Pecahan biasa · KPK"),
  question(14, "Penjumlahan", "Hitung hasil: 3 2/5 + 1 3/10 = …", ["4 1/2", "4 7/10", "5 1/10", "3 7/10"], "4 7/10", "2/5 = 4/10. Jadi 4/10 + 3/10 = 7/10 dan 3 + 1 = 4.", "Pecahan campuran · samakan penyebut"),
  question(15, "Penjumlahan", "Hitung hasil: 2 5/6 + 1 1/3 = …", ["3 5/6", "4", "4 1/6", "4 1/3"], "4 1/6", "1 1/3 = 1 2/6. Jumlah bagian pecahan 5/6 + 2/6 = 7/6 = 1 1/6, lalu bagian bulat menjadi 4.", "Pecahan campuran · menyimpan 1"),
  question(16, "Penjumlahan", "Hitung hasil: 7/10 + 3/5 = …", ["1 1/10", "1 3/10", "1 2/5", "13/15"], "1 3/10", "3/5 = 6/10. Jadi 7/10 + 6/10 = 13/10 = 1 3/10.", "Pecahan biasa · ubah ke campuran"),
  question(17, "Penjumlahan", "Hitung hasil: 1 5/8 + 2/3 = …", ["2 5/24", "2 7/24", "2 9/24", "3 1/24"], "2 7/24", "KPK 8 dan 3 adalah 24. 5/8 = 15/24 dan 2/3 = 16/24, jumlahnya 31/24 = 1 7/24, lalu ditambah 1 menjadi 2 7/24.", "Pecahan campuran · KPK"),
  question(18, "Penjumlahan", "Hitung hasil: 4 1/5 + 2 3/4 = …", ["6 7/20", "6 19/20", "7 1/20", "5 19/20"], "6 19/20", "1/5 = 4/20 dan 3/4 = 15/20. Jumlah pecahannya 19/20, sedangkan bagian bulatnya 4 + 2 = 6.", "Pecahan campuran · KPK"),
  question(19, "Penjumlahan", "Hitung hasil: 11/12 + 5/18 = …", ["1 5/36", "1 7/36", "1 1/4", "43/54"], "1 7/36", "KPK 12 dan 18 adalah 36. 11/12 = 33/36 dan 5/18 = 10/36, jadi 43/36 = 1 7/36.", "Pecahan biasa · KPK"),
  question(20, "Penjumlahan", "Hitung hasil: 2/5 + 1 7/10 = …", ["1 9/10", "2", "2 1/10", "2 3/10"], "2 1/10", "2/5 = 4/10. Jadi 4/10 + 7/10 = 11/10 = 1 1/10, lalu ditambah 1 menjadi 2 1/10.", "Pecahan campuran · menyimpan 1"),

  question(21, "Pengurangan", "Hitung hasil: 7/8 − 3/8 = …", ["3/8", "1/2", "5/8", "4/8"], "1/2", "Penyebut sama, 7 − 3 = 4. Jadi 4/8 disederhanakan menjadi 1/2.", "Pecahan biasa · sederhanakan"),
  question(22, "Pengurangan", "Hitung hasil: 5/6 − 1/3 = …", ["1/3", "1/2", "2/3", "4/6"], "1/2", "1/3 = 2/6. Jadi 5/6 − 2/6 = 3/6 = 1/2.", "Pecahan biasa · samakan penyebut"),
  question(23, "Pengurangan", "Hitung hasil: 9/10 − 1/5 = …", ["6/10", "7/10", "4/5", "8/10"], "7/10", "1/5 = 2/10. Maka 9/10 − 2/10 = 7/10.", "Pecahan biasa · samakan penyebut"),
  question(24, "Pengurangan", "Hitung hasil: 3/4 − 1/8 = …", ["1/2", "5/8", "6/8", "3/8"], "5/8", "3/4 = 6/8. Jadi 6/8 − 1/8 = 5/8.", "Pecahan biasa · samakan penyebut"),
  question(25, "Pengurangan", "Hitung hasil: 1 1/4 − 3/4 = …", ["1/4", "1/2", "3/4", "1"], "1/2", "1 1/4 = 5/4. Kemudian 5/4 − 3/4 = 2/4 = 1/2.", "Pecahan campuran · ubah ke biasa"),
  question(26, "Pengurangan", "Hitung hasil: 2 − 5/6 = …", ["1", "1 1/6", "1 1/3", "5/6"], "1 1/6", "2 = 12/6. Jadi 12/6 − 5/6 = 7/6 = 1 1/6.", "Pecahan biasa · ubah ke campuran"),
  question(27, "Pengurangan", "Hitung hasil: 3 1/2 − 1 3/4 = …", ["1 1/2", "1 3/4", "2", "2 1/4"], "1 3/4", "3 1/2 = 14/4 dan 1 3/4 = 7/4. Jadi 14/4 − 7/4 = 7/4 = 1 3/4.", "Pecahan campuran · samakan penyebut"),
  question(28, "Pengurangan", "Hitung hasil: 4 1/3 − 2 1/6 = …", ["1 5/6", "2 1/6", "2 1/3", "2 1/2"], "2 1/6", "1/3 = 2/6. Ubah ke perenam: 4 2/6 − 2 1/6 = 2 1/6.", "Pecahan campuran · samakan penyebut"),
  question(29, "Pengurangan", "Hitung hasil: 5 1/5 − 2 3/10 = …", ["2 3/5", "2 9/10", "3", "3 1/10"], "2 9/10", "1/5 = 2/10. Jadi 5 2/10 − 2 3/10 perlu meminjam 1: 4 12/10 − 2 3/10 = 2 9/10.", "Pecahan campuran · meminjam"),
  question(30, "Pengurangan", "Hitung hasil: 2 3/4 − 1 5/8 = …", ["1", "1 1/8", "1 1/4", "1 3/8"], "1 1/8", "3/4 = 6/8. Maka 2 6/8 − 1 5/8 = 1 1/8.", "Pecahan campuran · samakan penyebut"),
  question(31, "Pengurangan", "Hitung hasil: 6 1/2 − 2 2/3 = …", ["3 1/2", "3 5/6", "4 1/6", "4 5/6"], "3 5/6", "KPK 2 dan 3 adalah 6. 6 3/6 − 2 4/6 perlu meminjam: 5 9/6 − 2 4/6 = 3 5/6.", "Pecahan campuran · meminjam"),
  question(32, "Pengurangan", "Hitung hasil: 7/8 − 1/3 = …", ["11/24", "13/24", "15/24", "1/2"], "13/24", "KPK 8 dan 3 adalah 24. 7/8 = 21/24 dan 1/3 = 8/24, sehingga hasilnya 13/24.", "Pecahan biasa · KPK"),
  question(33, "Pengurangan", "Hitung hasil: 5/6 − 3/10 = …", ["7/15", "8/15", "9/15", "2/3"], "8/15", "KPK 6 dan 10 adalah 30. 5/6 = 25/30 dan 3/10 = 9/30, jadi 16/30 = 8/15.", "Pecahan biasa · sederhanakan"),
  question(34, "Pengurangan", "Hitung hasil: 4 2/5 − 1 7/10 = …", ["2 3/5", "2 7/10", "2 9/10", "3 1/10"], "2 7/10", "2/5 = 4/10. Jadi 4 4/10 − 1 7/10 perlu meminjam: 3 14/10 − 1 7/10 = 2 7/10.", "Pecahan campuran · meminjam"),
  question(35, "Pengurangan", "Hitung hasil: 3 1/3 − 2/9 = …", ["2 8/9", "3 1/9", "3 2/9", "3 1/3"], "3 1/9", "1/3 = 3/9. Jadi 3 3/9 − 2/9 = 3 1/9.", "Pecahan campuran · samakan penyebut"),

  question(36, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 1/4, 3/8, 1/2", ["1/4 < 3/8 < 1/2", "3/8 < 1/4 < 1/2", "1/2 < 3/8 < 1/4", "1/4 < 1/2 < 3/8"], "1/4 < 3/8 < 1/2", "Ubah ke perdelapan: 1/4 = 2/8, 3/8 = 3/8, dan 1/2 = 4/8.", "Membandingkan pecahan biasa"),
  question(37, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 2/3, 3/4, 5/6", ["2/3 < 3/4 < 5/6", "3/4 < 2/3 < 5/6", "5/6 < 3/4 < 2/3", "2/3 < 5/6 < 3/4"], "2/3 < 3/4 < 5/6", "Dengan penyebut 12: 2/3 = 8/12, 3/4 = 9/12, dan 5/6 = 10/12.", "Membandingkan pecahan biasa"),
  question(38, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 1/2, 3/5, 7/10", ["1/2 < 3/5 < 7/10", "3/5 < 1/2 < 7/10", "7/10 < 3/5 < 1/2", "1/2 < 7/10 < 3/5"], "1/2 < 3/5 < 7/10", "Ubah ke persepuluh: 1/2 = 5/10, 3/5 = 6/10, dan 7/10 tetap.", "Membandingkan pecahan biasa"),
  question(39, "Urutan pecahan", "Urutkan dari terbesar ke terkecil: 1 1/4, 1 1/2, 1 3/4", ["1 3/4 > 1 1/2 > 1 1/4", "1 1/4 > 1 1/2 > 1 3/4", "1 1/2 > 1 3/4 > 1 1/4", "1 1/4 > 1 3/4 > 1 1/2"], "1 3/4 > 1 1/2 > 1 1/4", "Bagian bulatnya sama-sama 1. Bandingkan pembilang: 3/4 lebih besar dari 2/4, lalu 2/4 lebih besar dari 1/4.", "Membandingkan pecahan campuran"),
  question(40, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 1 1/3, 1 1/2, 1 3/4", ["1 1/3 < 1 1/2 < 1 3/4", "1 1/2 < 1 1/3 < 1 3/4", "1 3/4 < 1 1/2 < 1 1/3", "1 1/3 < 1 3/4 < 1 1/2"], "1 1/3 < 1 1/2 < 1 3/4", "Bagian bulatnya sama-sama 1. Dengan penyebut 12, pecahannya menjadi 4/12, 6/12, dan 9/12.", "Membandingkan pecahan campuran"),
  question(41, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 2/5, 1/2, 3/4", ["2/5 < 1/2 < 3/4", "1/2 < 2/5 < 3/4", "3/4 < 1/2 < 2/5", "2/5 < 3/4 < 1/2"], "2/5 < 1/2 < 3/4", "Ubah ke persepuluh: 2/5 = 4/10, 1/2 = 5/10, dan 3/4 = 7,5/10. Urutannya tetap seperti pilihan pertama.", "Membandingkan pecahan biasa"),
  question(42, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 5/8, 2/3, 3/4", ["5/8 < 2/3 < 3/4", "2/3 < 5/8 < 3/4", "3/4 < 2/3 < 5/8", "5/8 < 3/4 < 2/3"], "5/8 < 2/3 < 3/4", "Dengan penyebut 24: 5/8 = 15/24, 2/3 = 16/24, dan 3/4 = 18/24.", "Membandingkan pecahan biasa"),
  question(43, "Urutan pecahan", "Urutkan dari terbesar ke terkecil: 2 1/4, 2 2/3, 2 5/6", ["2 5/6 > 2 2/3 > 2 1/4", "2 1/4 > 2 2/3 > 2 5/6", "2 2/3 > 2 5/6 > 2 1/4", "2 1/4 > 2 5/6 > 2 2/3"], "2 5/6 > 2 2/3 > 2 1/4", "Bagian bulat sama-sama 2. Dengan penyebut 12, pecahan sisanya 10/12, 8/12, dan 3/12.", "Membandingkan pecahan campuran"),
  question(44, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 1 2/5, 1 3/4, 2 1/8", ["1 2/5 < 1 3/4 < 2 1/8", "1 3/4 < 1 2/5 < 2 1/8", "2 1/8 < 1 3/4 < 1 2/5", "1 2/5 < 2 1/8 < 1 3/4"], "1 2/5 < 1 3/4 < 2 1/8", "Semua bagian bulat dibandingkan lebih dulu: bilangan dengan bagian bulat 1 lebih kecil dari 2. Di antara yang bulatnya 1, 2/5 < 3/4.", "Membandingkan pecahan campuran"),
  question(45, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 3/10, 2/5, 7/10", ["3/10 < 2/5 < 7/10", "2/5 < 3/10 < 7/10", "7/10 < 2/5 < 3/10", "3/10 < 7/10 < 2/5"], "3/10 < 2/5 < 7/10", "2/5 = 4/10. Jadi 3/10 < 4/10 < 7/10.", "Membandingkan pecahan biasa"),
  question(46, "Urutan pecahan", "Urutkan dari terbesar ke terkecil: 4/5, 7/8, 1 1/10", ["1 1/10 > 7/8 > 4/5", "4/5 > 7/8 > 1 1/10", "7/8 > 1 1/10 > 4/5", "1 1/10 > 4/5 > 7/8"], "1 1/10 > 7/8 > 4/5", "1 1/10 lebih besar dari 1, sedangkan 7/8 dan 4/5 kurang dari 1. Lalu 7/8 = 35/40 dan 4/5 = 32/40.", "Gabungan biasa & campuran"),
  question(47, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 2 1/6, 2 1/3, 2 1/2", ["2 1/6 < 2 1/3 < 2 1/2", "2 1/3 < 2 1/6 < 2 1/2", "2 1/2 < 2 1/3 < 2 1/6", "2 1/6 < 2 1/2 < 2 1/3"], "2 1/6 < 2 1/3 < 2 1/2", "Bagian bulat sama-sama 2. Dengan penyebut 6, pecahannya menjadi 1/6, 2/6, dan 3/6.", "Membandingkan pecahan campuran"),
  question(48, "Urutan pecahan", "Urutkan dari terbesar ke terkecil: 3/4, 5/8, 2/3", ["3/4 > 2/3 > 5/8", "5/8 > 2/3 > 3/4", "2/3 > 3/4 > 5/8", "3/4 > 5/8 > 2/3"], "3/4 > 2/3 > 5/8", "Dengan penyebut 24: 3/4 = 18/24, 2/3 = 16/24, dan 5/8 = 15/24.", "Membandingkan pecahan biasa"),
  question(49, "Urutan pecahan", "Urutkan dari terkecil ke terbesar: 1 1/6, 1 1/5, 1 1/4", ["1 1/6 < 1 1/5 < 1 1/4", "1 1/5 < 1 1/6 < 1 1/4", "1 1/4 < 1 1/5 < 1 1/6", "1 1/6 < 1 1/4 < 1 1/5"], "1 1/6 < 1 1/5 < 1 1/4", "Bagian bulat sama-sama 1. Nilainya sekitar 1,17; 1,20; dan 1,25, sehingga urutannya seperti pilihan pertama.", "Membandingkan pecahan campuran"),
  question(50, "Urutan pecahan", "Urutkan dari terbesar ke terkecil: 2 1/3, 2 3/8, 2 1/2", ["2 1/2 > 2 3/8 > 2 1/3", "2 1/3 > 2 3/8 > 2 1/2", "2 3/8 > 2 1/2 > 2 1/3", "2 1/2 > 2 1/3 > 2 3/8"], "2 1/2 > 2 3/8 > 2 1/3", "Bagian bulat sama-sama 2. Dengan penyebut 24, pecahannya menjadi 12/24, 9/24, dan 8/24.", "Membandingkan pecahan campuran"),
];

export function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}
