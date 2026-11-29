import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Check,
  ChevronRight,
  CircleHelp,
  Compass,
  Layers3,
  Lightbulb,
  ListChecks,
  Minus,
  Plus,
  RotateCcw,
  Scale,
  Sparkles,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { FRACTION_QUESTIONS, type Question, type QuestionKind } from "@/game/questions";

const TOTAL_QUESTIONS = FRACTION_QUESTIONS.length;
const MILESTONES = [
  { label: "Mulai", caption: "Kenali pecahan", index: 0 },
  { label: "Tambah", caption: "Jumlahkan", index: 9 },
  { label: "Kurang", caption: "Kurangkan", index: 19 },
  { label: "Urut", caption: "Bandingkan", index: 34 },
  { label: "Puncak", caption: "Selesaikan", index: 49 },
];

function renderMathText(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+)/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) parts.push(text.slice(cursor, match.index));
    const mixed = Boolean(match[1]);
    parts.push(
      <span className="fraction-token" key={`${match.index}-${match[0]}`}>
        {mixed && <span className="fraction-whole">{match[1]}</span>}
        <span className="fraction-stack" aria-label={match[0]}>
          <span>{mixed ? match[2] : match[4]}</span>
          <span>{mixed ? match[3] : match[5]}</span>
        </span>
      </span>,
    );
    cursor = pattern.lastIndex;
  }

  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}

function kindIcon(kind: QuestionKind) {
  if (kind === "Penjumlahan") return <Plus size={14} strokeWidth={3} />;
  if (kind === "Pengurangan") return <Minus size={14} strokeWidth={3} />;
  return <Scale size={14} strokeWidth={2.7} />;
}

function scoreMessage(score: number) {
  if (score >= 45) return "Luar biasa! Kamu sudah siap menaklukkan pecahan yang lebih menantang.";
  if (score >= 35) return "Hebat! Dasar pecahanmu kuat. Rapikan beberapa langkah hitung dan lanjutkan.";
  if (score >= 25) return "Bagus, kamu sudah menemukan banyak pola. Coba ulangi untuk menambah ketepatan.";
  return "Tidak apa-apa—setiap kesalahan adalah petunjuk. Baca pembahasan lalu coba lagi.";
}

function Brand() {
  return (
    <div className="brand-lockup">
      <div className="brand-mark" aria-hidden="true">
        <span>½</span>
      </div>
      <div>
        <p className="eyebrow">Matematika kelas 5 SD</p>
        <h1>Misi Pecahan</h1>
      </div>
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <main className="app-shell">
      <header className="topbar">
        <Brand />
        <div className="header-tag"><Compass size={16} /> Petualangan 01</div>
      </header>

      <section className="intro-grid">
        <div className="intro-copy">
          <div className="title-kicker"><Sparkles size={16} /> Jurnal tantangan pecahan</div>
          <h2>Naik satu dahan, kuasai satu pecahan.</h2>
          <p className="lead-copy">
            Jelajahi 50 soal pilihan ganda tentang penjumlahan, pengurangan, dan urutan pecahan biasa maupun pecahan campuran. Kerjakan pelan-pelan—setiap jawaban punya pembahasan singkat.
          </p>
          <div className="topic-pills" aria-label="Materi kuis">
            <span><Plus size={14} /> Penjumlahan · 20</span>
            <span><Minus size={14} /> Pengurangan · 15</span>
            <span><Scale size={14} /> Urutan · 15</span>
          </div>
          <button type="button" className="primary-action" onClick={onStart}>
            Mulai misi <ArrowRight size={19} strokeWidth={2.8} />
          </button>
          <p className="helper-note"><CircleHelp size={14} /> Tidak ada batas waktu. Fokus pada langkahnya.</p>
        </div>

        <div className="intro-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="fraction-card card-back"><span>3</span><i /><span>4</span></div>
          <div className="fraction-card card-front"><span>1</span><i /><span>2</span></div>
          <div className="art-leaf leaf-left">✦</div>
          <div className="art-leaf leaf-right">✦</div>
          <div className="art-caption"><BookOpen size={15} /> 50 soal · satu jalur belajar</div>
        </div>
      </section>

      <section className="intro-stats" aria-label="Ringkasan kuis">
        <div className="stat-card"><div className="stat-icon amber"><ListChecks size={18} /></div><div><strong>50</strong><span>soal pilihan ganda</span></div></div>
        <div className="stat-card"><div className="stat-icon green"><Layers3 size={18} /></div><div><strong>2</strong><span>bentuk pecahan</span></div></div>
        <div className="stat-card"><div className="stat-icon coral"><Lightbulb size={18} /></div><div><strong>∞</strong><span>kesempatan belajar</span></div></div>
      </section>

      <footer className="page-footer"><span>Setiap langkah kecil membuat pemahaman tumbuh.</span><span className="footer-mark">Pecahan · kelas 5</span></footer>
    </main>
  );
}

function ProgressRail({ questionIndex, score, answeredCount }: { questionIndex: number; score: number; answeredCount: number }) {
  const progress = ((questionIndex + 1) / TOTAL_QUESTIONS) * 100;
  const ringStyle = { "--ring-progress": `${progress * 3.6}deg` } as CSSProperties;

  return (
    <aside className="progress-rail" aria-label="Progres misi">
      <div className="progress-card">
        <div className="progress-card-heading">
          <div><p className="eyebrow">Peta perjalanan</p><h3>Jalur pecahan</h3></div>
          <Target size={21} />
        </div>
        <div className="progress-ring" style={ringStyle}>
          <div className="ring-inner"><strong>{String(questionIndex + 1).padStart(2, "0")}</strong><span>/ {TOTAL_QUESTIONS}</span></div>
        </div>
        <p className="progress-caption">soal yang sedang dijelajahi</p>
        <div className="progress-meter"><span style={{ width: `${progress}%` }} /></div>
        <div className="progress-numbers"><span>{answeredCount} terjawab</span><strong>{score} tepat</strong></div>
      </div>

      <div className="milestone-card">
        <p className="eyebrow">Lima dahan</p>
        <div className="milestone-list">
          {MILESTONES.map((milestone) => {
            const reached = questionIndex >= milestone.index;
            const current = questionIndex === milestone.index;
            return (
              <div className={`milestone ${reached ? "reached" : ""} ${current ? "current" : ""}`} key={milestone.label}>
                <div className="milestone-dot">{reached ? <Check size={13} strokeWidth={3} /> : <span />}</div>
                <div><strong>{milestone.label}</strong><span>{milestone.caption}</span></div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="tip-card"><Lightbulb size={17} /><p><strong>Tip cepat</strong>Samakan penyebut sebelum menjumlahkan atau mengurangkan pecahan.</p></div>
    </aside>
  );
}

function Quiz({ onFinish }: { onFinish: (answers: Record<string, string>) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const question: Question = FRACTION_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const correctCount = useMemo(
    () => Object.entries(answers).filter(([id, answer]) => FRACTION_QUESTIONS.find((item) => item.id === id)?.answer === answer).length,
    [answers],
  );

  const chooseAnswer = (answer: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answer);
    setAnswers((current) => ({ ...current, [question.id]: answer }));
  };

  const nextQuestion = () => {
    if (selectedAnswer === null) return;
    if (currentIndex === TOTAL_QUESTIONS - 1) {
      onFinish({ ...answers });
      return;
    }
    setCurrentIndex((current) => current + 1);
    setSelectedAnswer(null);
  };

  const isCorrect = selectedAnswer === question.answer;

  return (
    <main className="app-shell quiz-shell">
      <header className="topbar">
        <Brand />
        <div className="quiz-top-meta"><span className="desktop-only">Materi: pecahan biasa & campuran</span><span className="mini-divider" /><strong>{String(currentIndex + 1).padStart(2, "0")} / {TOTAL_QUESTIONS}</strong></div>
      </header>

      <div className="quiz-layout">
        <section className="quiz-card" aria-live="polite">
          <div className="quiz-card-topline">
            <span className={`kind-chip kind-${question.kind === "Penjumlahan" ? "add" : question.kind === "Pengurangan" ? "subtract" : "order"}`}>
              {kindIcon(question.kind)} {question.kind}
            </span>
            <span className="difficulty-label">{question.difficulty}</span>
          </div>
          <div className="question-number"><span>Soal</span><strong>{String(currentIndex + 1).padStart(2, "0")}</strong><i /></div>
          <h2 className={question.kind === "Urutan pecahan" ? "order-prompt" : "math-prompt"}>{renderMathText(question.prompt)}</h2>
          <p className="answer-instruction">Pilih satu jawaban yang paling tepat.</p>

          <div className="answer-grid" role="radiogroup" aria-label="Pilihan jawaban">
            {question.options.map((option, index) => {
              const correct = option === question.answer;
              const chosen = option === selectedAnswer;
              const state = selectedAnswer === null ? "" : correct ? "answer-correct" : chosen ? "answer-wrong" : "answer-muted";
              return (
                <button
                  type="button"
                  className={`answer-option ${state}`}
                  key={option}
                  onClick={() => chooseAnswer(option)}
                  disabled={selectedAnswer !== null}
                  role="radio"
                  aria-checked={chosen}
                  aria-label={`Pilihan ${String.fromCharCode(65 + index)}: ${option}`}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                  <span className="option-copy">{renderMathText(option)}</span>
                  {selectedAnswer !== null && correct && <Check size={19} strokeWidth={3} />}
                  {selectedAnswer !== null && chosen && !correct && <X size={19} strokeWidth={3} />}
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null ? (
            <div className={`feedback-panel ${isCorrect ? "feedback-good" : "feedback-try"}`}>
              <div className="feedback-icon">{isCorrect ? <BadgeCheck size={20} /> : <Lightbulb size={20} />}</div>
              <div className="feedback-copy"><strong>{isCorrect ? "Tepat! Satu dahan lebih tinggi." : "Belum tepat—jadikan ini petunjuk."}</strong><p>{question.explanation}</p></div>
            </div>
          ) : (
            <div className="quiet-hint"><CircleHelp size={16} /> Ingat: pecahan senilai punya nilai yang sama walau bentuknya berbeda.</div>
          )}

          <div className="quiz-actions">
            <span className="question-footnote"><BookOpen size={15} /> Pembahasan muncul setelah memilih</span>
            <button type="button" className="next-action" onClick={nextQuestion} disabled={selectedAnswer === null}>
              {currentIndex === TOTAL_QUESTIONS - 1 ? "Lihat hasil" : "Lanjut soal"} <ChevronRight size={18} />
            </button>
          </div>
        </section>

        <ProgressRail questionIndex={currentIndex} score={correctCount} answeredCount={answeredCount} />
      </div>
      <footer className="page-footer quiz-footer"><span><Sparkles size={14} /> Jawab dengan teliti, bukan terburu-buru.</span><span className="footer-mark">Misi Pecahan · 50 tantangan</span></footer>
    </main>
  );
}

function Results({ answers, onRestart }: { answers: Record<string, string>; onRestart: () => void }) {
  const score = FRACTION_QUESTIONS.reduce((total, question) => total + (answers[question.id] === question.answer ? 1 : 0), 0);
  const percentage = Math.round((score / TOTAL_QUESTIONS) * 100);
  const ringStyle = { "--ring-progress": `${percentage * 3.6}deg` } as CSSProperties;

  return (
    <main className="app-shell result-shell">
      <header className="topbar"><Brand /><div className="header-tag"><Trophy size={16} /> Misi selesai</div></header>
      <section className="result-card">
        <div className="result-sparkle"><Sparkles size={20} /></div>
        <p className="eyebrow">Catatan perjalananmu</p>
        <h2>Selamat, kamu sampai di puncak.</h2>
        <p className="result-copy">Kamu sudah menuntaskan seluruh 50 soal pecahan. Simpan langkah yang tepat, lalu gunakan yang keliru sebagai petunjuk berikutnya.</p>
        <div className="result-score-row">
          <div className="result-ring" style={ringStyle}><div className="ring-inner"><strong>{score}</strong><span>/ {TOTAL_QUESTIONS}</span></div></div>
          <div className="result-summary"><span>Ketepatan</span><strong>{percentage}%</strong><p>{scoreMessage(score)}</p></div>
        </div>
        <div className="result-stats"><div><strong>{score}</strong><span>jawaban tepat</span></div><div><strong>{TOTAL_QUESTIONS - score}</strong><span>perlu diulang</span></div><div><strong>50</strong><span>soal selesai</span></div></div>
        <button type="button" className="primary-action" onClick={onRestart}><RotateCcw size={18} /> Ulangi misi</button>
      </section>
      <footer className="page-footer"><span><Trophy size={14} /> Satu latihan selesai, satu langkah bertumbuh.</span><span className="footer-mark">Misi Pecahan · kelas 5</span></footer>
    </main>
  );
}

export default function Home() {
  const [status, setStatus] = useState<"intro" | "quiz" | "results">("intro");
  const [answers, setAnswers] = useState<Record<string, string>>({});

  if (status === "intro") return <Intro onStart={() => setStatus("quiz")} />;
  if (status === "results") return <Results answers={answers} onRestart={() => { setAnswers({}); setStatus("intro"); }} />;
  return <Quiz onFinish={(finalAnswers) => { setAnswers(finalAnswers); setStatus("results"); }} />;
}
