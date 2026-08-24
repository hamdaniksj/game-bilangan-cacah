// Kanopi Eksplorer: setiap pos menghadirkan tantangan baru yang aman, bervariasi, dan sesuai bilangan cacah hingga 100.000.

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
  difficulty: string;
};

type Random = () => number;
type Operation = "add" | "subtract" | "multiply" | "divide" | "story";

const MAX_NUMBER = 100_000;

const randomInteger = (min: number, max: number, random: Random) => {
  const safeMin = Math.ceil(Math.min(min, max));
  const safeMax = Math.floor(Math.max(min, max));
  return Math.floor(random() * (safeMax - safeMin + 1)) + safeMin;
};

const pick = <T,>(items: T[], random: Random) => items[Math.floor(random() * items.length)]!;

const shuffle = <T,>(items: T[], random: Random) => {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const replacementIndex = Math.floor(random() * (index + 1));
    [next[index], next[replacementIndex]] = [next[replacementIndex]!, next[index]!];
  }
  return next;
};

const makeOptions = (answer: number, level: number, random: Random) => {
  const values = new Set<number>([answer]);
  const scale = Math.max(5, Math.round(answer * (0.045 + Math.min(level, 24) * 0.0035)));
  const predictableOffsets = [-scale, scale, -scale * 2, scale * 2, -scale * 3, scale * 3];

  predictableOffsets.forEach((offset) => {
    if (values.size < 4) values.add(Math.max(0, answer + offset));
  });

  while (values.size < 4) {
    values.add(Math.max(0, answer + randomInteger(-scale * 3, scale * 3, random)));
  }

  return shuffle(Array.from(values), random);
};

const getDifficulty = (level: number) => {
  if (level < 5) return "Jalur tunas";
  if (level < 12) return "Jalur dahan";
  if (level < 25) return "Jalur kanopi";
  return "Jalur penjelajah";
};

const makeQuestion = (
  kind: QuestionKind,
  prompt: string,
  answer: number,
  explanation: string,
  level: number,
  random: Random,
): Question => ({
  id: `q-${Date.now()}-${Math.floor(random() * 1_000_000)}`,
  kind,
  prompt,
  answer,
  options: makeOptions(answer, level, random),
  explanation,
  difficulty: getDifficulty(level),
});

const createAddition = (level: number, random: Random) => {
  const maximum = Math.min(MAX_NUMBER, 16_000 + level * 5_000);
  const first = randomInteger(850, Math.floor(maximum * 0.68), random);
  const second = randomInteger(350, Math.max(350, maximum - first), random);
  const answer = first + second;
  return makeQuestion(
    "Penjumlahan",
    `${formatNumber(first)} + ${formatNumber(second)} = …`,
    answer,
    `Jumlahkan kedua bilangan: ${formatNumber(first)} + ${formatNumber(second)} = ${formatNumber(answer)}.`,
    level,
    random,
  );
};

const createSubtraction = (level: number, random: Random) => {
  const maximum = Math.min(MAX_NUMBER, 18_000 + level * 5_200);
  const minimum = Math.min(8_000, Math.floor(maximum * 0.48));
  const first = randomInteger(minimum, maximum, random);
  const second = randomInteger(200, Math.max(200, first - 150), random);
  const answer = first - second;
  return makeQuestion(
    "Pengurangan",
    `${formatNumber(first)} − ${formatNumber(second)} = …`,
    answer,
    `Kurangkan ${formatNumber(second)} dari ${formatNumber(first)}. Hasilnya ${formatNumber(answer)}.`,
    level,
    random,
  );
};

const createMultiplication = (level: number, random: Random) => {
  const first = randomInteger(12, Math.min(480, 38 + level * 11), random);
  const secondMaximum = Math.min(120, Math.floor(MAX_NUMBER / first));
  const second = randomInteger(2, Math.max(2, secondMaximum), random);
  const answer = first * second;
  return makeQuestion(
    "Perkalian",
    `${formatNumber(first)} × ${formatNumber(second)} = …`,
    answer,
    `${formatNumber(first)} dikali ${formatNumber(second)} menghasilkan ${formatNumber(answer)}.`,
    level,
    random,
  );
};

const createDivision = (level: number, random: Random) => {
  const divisor = randomInteger(2, Math.min(120, 10 + level * 4), random);
  const quotientMinimum = Math.min(120, 10 + level * 3);
  const quotientMaximum = Math.min(15_000, Math.floor(MAX_NUMBER / divisor));
  const quotient = randomInteger(quotientMinimum, quotientMaximum, random);
  const dividend = divisor * quotient;
  return makeQuestion(
    "Pembagian",
    `${formatNumber(dividend)} ÷ ${formatNumber(divisor)} = …`,
    quotient,
    `Karena ${formatNumber(divisor)} × ${formatNumber(quotient)} = ${formatNumber(dividend)}, hasil baginya adalah ${formatNumber(quotient)}.`,
    level,
    random,
  );
};

const createStory = (level: number, random: Random) => {
  const storyType = pick<Operation>(["add", "subtract", "multiply", "divide"], random);

  if (storyType === "add") {
    const first = randomInteger(1_500, Math.min(45_000, 7_000 + level * 2_100), random);
    const second = randomInteger(900, Math.min(42_000, 6_500 + level * 1_900), random);
    const answer = first + second;
    return makeQuestion(
      "Soal cerita",
      `Raka mengumpulkan ${formatNumber(first)} daun kering untuk proyek daur ulang. Temannya menambahkan ${formatNumber(second)} daun. Berapa daun yang terkumpul?`,
      answer,
      `Gabungkan kedua kumpulan daun: ${formatNumber(first)} + ${formatNumber(second)} = ${formatNumber(answer)}.`,
      level,
      random,
    );
  }

  if (storyType === "subtract") {
    const stock = randomInteger(12_000, Math.min(MAX_NUMBER, 30_000 + level * 4_800), random);
    const used = randomInteger(900, Math.max(900, stock - 500), random);
    const answer = stock - used;
    return makeQuestion(
      "Soal cerita",
      `Kebun sekolah memiliki ${formatNumber(stock)} bibit. Sebanyak ${formatNumber(used)} bibit ditanam hari ini. Berapa bibit yang masih tersedia?`,
      answer,
      `Hitung sisa bibit: ${formatNumber(stock)} − ${formatNumber(used)} = ${formatNumber(answer)}.`,
      level,
      random,
    );
  }

  if (storyType === "multiply") {
    const boxes = randomInteger(6, Math.min(70, 12 + level * 3), random);
    const perBox = randomInteger(120, Math.min(1_200, 250 + level * 40), random);
    const answer = boxes * perBox;
    return makeQuestion(
      "Soal cerita",
      `Ada ${formatNumber(boxes)} kotak buah pengetahuan. Setiap kotak berisi ${formatNumber(perBox)} kartu angka. Berapa kartu angka seluruhnya?`,
      answer,
      `Kalikan banyak kotak dan isi tiap kotak: ${formatNumber(boxes)} × ${formatNumber(perBox)} = ${formatNumber(answer)}.`,
      level,
      random,
    );
  }

  const groups = randomInteger(3, Math.min(60, 8 + level * 2), random);
  const each = randomInteger(120, Math.min(1_800, 320 + level * 60), random);
  const total = groups * each;
  return makeQuestion(
    "Soal cerita",
    `Sebanyak ${formatNumber(total)} biji ditanam merata pada ${formatNumber(groups)} petak kebun. Setiap petak menerima berapa biji?`,
    each,
    `Bagi jumlah biji secara merata: ${formatNumber(total)} ÷ ${formatNumber(groups)} = ${formatNumber(each)}.`,
    level,
    random,
  );
};

export function createRandomQuestion(level: number, random: Random = Math.random): Question {
  const safeLevel = Math.max(1, Math.floor(level));
  const operation = pick<Operation>(["add", "subtract", "multiply", "divide", "story"], random);

  if (operation === "add") return createAddition(safeLevel, random);
  if (operation === "subtract") return createSubtraction(safeLevel, random);
  if (operation === "multiply") return createMultiplication(safeLevel, random);
  if (operation === "divide") return createDivision(safeLevel, random);
  return createStory(safeLevel, random);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}
