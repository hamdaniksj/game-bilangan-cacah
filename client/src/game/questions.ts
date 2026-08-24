// Kanopi Eksplorer: soal terasa sebagai pos petualangan yang jelas, suportif, dan mudah dipindai.

export type QuestionKind =
  | "Penjumlahan"
  | "Pengurangan"
  | "Perkalian"
  | "Pembagian"
  | "Soal cerita";

export type Question = {
  id: string;
  kind: QuestionKind;
  prompt: string;
  options: number[];
  answer: number;
  explanation: string;
};

export const QUESTIONS: Question[] = [
  {
    id: "add-1",
    kind: "Penjumlahan",
    prompt: "48.750 + 21.325 = …",
    options: [70_075, 69_075, 71_075, 70_175],
    answer: 70_075,
    explanation: "48.750 + 21.325 = 70.075.",
  },
  {
    id: "sub-1",
    kind: "Pengurangan",
    prompt: "90.000 − 27.645 = …",
    options: [62_355, 63_355, 62_455, 61_355],
    answer: 62_355,
    explanation: "90.000 − 27.645 = 62.355.",
  },
  {
    id: "mul-1",
    kind: "Perkalian",
    prompt: "125 × 48 = …",
    options: [6_000, 5_800, 6_250, 6_400],
    answer: 6_000,
    explanation: "125 × 48 = 125 × (50 − 2) = 6.250 − 250 = 6.000.",
  },
  {
    id: "div-1",
    kind: "Pembagian",
    prompt: "84.000 ÷ 12 = …",
    options: [7_000, 6_000, 7_200, 7_500],
    answer: 7_000,
    explanation: "84.000 dibagi 12 sama dengan 7.000.",
  },
  {
    id: "story-1",
    kind: "Soal cerita",
    prompt:
      "Perpustakaan menerima 36.750 buku pada bulan Januari dan 28.425 buku pada bulan Februari. Berapa buku yang diterima seluruhnya?",
    options: [65_175, 64_175, 66_175, 65_075],
    answer: 65_175,
    explanation: "Jumlahkan buku dari kedua bulan: 36.750 + 28.425 = 65.175.",
  },
  {
    id: "add-2",
    kind: "Penjumlahan",
    prompt: "19.875 + 45.620 = …",
    options: [65_495, 64_495, 65_595, 66_495],
    answer: 65_495,
    explanation: "19.875 + 45.620 = 65.495.",
  },
  {
    id: "sub-2",
    kind: "Pengurangan",
    prompt: "75.000 − 18.976 = …",
    options: [56_024, 57_024, 56_124, 55_024],
    answer: 56_024,
    explanation: "75.000 − 18.976 = 56.024.",
  },
  {
    id: "mul-2",
    kind: "Perkalian",
    prompt: "240 × 35 = …",
    options: [8_400, 7_200, 8_500, 9_400],
    answer: 8_400,
    explanation: "240 × 35 = 240 × (30 + 5) = 7.200 + 1.200 = 8.400.",
  },
  {
    id: "div-2",
    kind: "Pembagian",
    prompt: "96.000 ÷ 24 = …",
    options: [4_000, 3_000, 4_200, 3_800],
    answer: 4_000,
    explanation: "96.000 dibagi 24 sama dengan 4.000.",
  },
  {
    id: "story-2",
    kind: "Soal cerita",
    prompt:
      "Sebanyak 72.000 bibit dibagikan merata ke 18 kelompok tani. Setiap kelompok menerima berapa bibit?",
    options: [4_000, 3_600, 4_500, 5_000],
    answer: 4_000,
    explanation: "Karena dibagikan merata, hitung 72.000 ÷ 18 = 4.000.",
  },
  {
    id: "add-3",
    kind: "Penjumlahan",
    prompt: "53.406 + 16.594 = …",
    options: [70_000, 69_000, 70_100, 71_000],
    answer: 70_000,
    explanation: "53.406 + 16.594 tepat menjadi 70.000.",
  },
  {
    id: "sub-3",
    kind: "Pengurangan",
    prompt: "100.000 − 46.728 = …",
    options: [53_272, 54_272, 53_372, 52_272],
    answer: 53_272,
    explanation: "100.000 − 46.728 = 53.272.",
  },
  {
    id: "mul-3",
    kind: "Perkalian",
    prompt: "320 × 125 = …",
    options: [40_000, 32_000, 42_000, 39_000],
    answer: 40_000,
    explanation: "320 × 125 = 32 × 125 × 10 = 4.000 × 10 = 40.000.",
  },
  {
    id: "div-3",
    kind: "Pembagian",
    prompt: "63.000 ÷ 35 = …",
    options: [1_800, 1_700, 1_900, 1_600],
    answer: 1_800,
    explanation: "63.000 ÷ 35 = 1.800 karena 35 × 1.800 = 63.000.",
  },
  {
    id: "story-3",
    kind: "Soal cerita",
    prompt:
      "Pada kegiatan daur ulang, sekolah mengumpulkan 15 kardus. Setiap kardus berisi 2.750 lembar kertas. Berapa lembar kertas yang terkumpul?",
    options: [41_250, 40_250, 42_250, 39_250],
    answer: 41_250,
    explanation: "15 × 2.750 = 41.250 lembar kertas.",
  },
];

export function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}
