// Kanopi Eksplorer: kartu jurnal hangat dan indikator pohon membuat kemajuan matematika terasa nyata.

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  Leaf,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import GameCanvas from "@/components/GameCanvas";
import { QUESTIONS, formatNumber, type Question } from "@/game/questions";

const LOGO = "/manus-storage/tunas-logo_4ba7bd6e.png";
const JOURNAL_ART = "/manus-storage/jurnal-matematika_56f48041.png";

type GamePhase = "intro" | "ready" | "feedback" | "complete";

function getDemoMode() {
  return new URLSearchParams(window.location.search).has("demo");
}

export default function Home() {
  const demo = useMemo(getDemoMode, []);
  const [phase, setPhase] = useState<GamePhase>(demo ? "ready" : "intro");
  const [level, setLevel] = useState(demo ? 3 : 1);
  const [questionIndex, setQuestionIndex] = useState(demo ? 7 : 0);
  const [correctCount, setCorrectCount] = useState(demo ? 2 : 0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const timerRef = useRef<number | null>(null);

  const question: Question = QUESTIONS[questionIndex % QUESTIONS.length];
  const nextLevel = Math.min(5, level + 1);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const startGame = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase("ready");
    setLevel(1);
    setQuestionIndex(0);
    setCorrectCount(0);
    setSelectedAnswer(null);
    setLastAnswerCorrect(null);
  };

  const advanceQuestion = () => {
    setQuestionIndex((value) => (value + 1) % QUESTIONS.length);
    setSelectedAnswer(null);
    setLastAnswerCorrect(null);
    setPhase("ready");
  };

  const chooseAnswer = (value: number) => {
    if (phase !== "ready") return;

    const isCorrect = value === question.answer;
    setSelectedAnswer(value);
    setLastAnswerCorrect(isCorrect);
    setPhase("feedback");

    if (isCorrect) {
      setCorrectCount((count) => count + 1);
      setLevel(nextLevel);
      timerRef.current = window.setTimeout(() => {
        if (nextLevel === 5) {
          setPhase("complete");
        } else {
          advanceQuestion();
        }
      }, 1400);
      return;
    }

    setLevel((current) => Math.max(1, current - 1));
    timerRef.current = window.setTimeout(advanceQuestion, 1550);
  };

  const feedbackTitle = lastAnswerCorrect
    ? "Tepat! Kamu naik satu dahan."
    : "Belum tepat, mari coba soal berikutnya.";

  return (
    <main className="game-shell">
      <GameCanvas level={level} />

      <div className="forest-tint" aria-hidden="true" />
      <section className="game-interface" aria-label="Permainan Petualangan Bilangan Cacah">
        <header className="game-header">
          <div className="brand-lockup">
            <img src={LOGO} alt="Logo tunas Petualangan Bilangan Cacah" className="brand-logo" />
            <div>
              <p className="eyebrow">Kelas 5 SD · bilangan sampai 100.000</p>
              <h1>Petualangan Bilangan Cacah</h1>
            </div>
          </div>
          <div className="header-badge" aria-label={`Level saat ini ${level} dari 5`}>
            <Leaf size={16} strokeWidth={2.7} />
            <span>Level {level}/5</span>
          </div>
        </header>

        <div className="screen-layout">
          <section className="journal-panel" aria-live="polite">
            <div className="journal-art-wrap" aria-hidden="true">
              <img src={JOURNAL_ART} alt="" className="journal-art" />
            </div>

            {phase === "intro" && (
              <div className="intro-content panel-content">
                <div className="mission-mark"><Sparkles size={24} /></div>
                <p className="section-kicker">Misi penjelajah</p>
                <h2>Naiklah hingga puncak pohon pengetahuan.</h2>
                <p className="intro-copy">
                  Jawab soal pilihan ganda tentang bilangan cacah. Jawaban benar membawamu satu dahan lebih tinggi. Jika belum tepat, kamu turun satu dahan dan dapat mencoba lagi pada soal baru.
                </p>
                <div className="mission-rules">
                  <div><ArrowUp size={18} /><span><strong>Benar</strong> · naik 1 level</span></div>
                  <div><ArrowDown size={18} /><span><strong>Belum tepat</strong> · turun 1 level</span></div>
                </div>
                <button className="primary-action" onClick={startGame}>
                  <span>Mulai petualangan</span>
                  <ArrowUp size={19} strokeWidth={2.8} />
                </button>
                <p className="tiny-note">Materi: penjumlahan, pengurangan, perkalian, pembagian, dan soal cerita.</p>
              </div>
            )}

            {(phase === "ready" || phase === "feedback") && (
              <div className="question-content panel-content">
                <div className="question-meta">
                  <span className="operation-chip"><BookOpen size={15} /> {question.kind}</span>
                  <span className="question-counter">Pos {questionIndex + 1}</span>
                </div>
                <p className="section-kicker">Soal tantangan</p>
                <h2 className={question.kind === "Soal cerita" ? "story-question" : "math-question"}>
                  {question.prompt}
                </h2>
                <p className="choose-prompt">Pilih jawaban yang paling tepat.</p>

                <div className="answer-grid" role="group" aria-label="Pilihan jawaban">
                  {question.options.map((option, index) => {
                    const optionState =
                      phase === "feedback"
                        ? option === question.answer
                          ? "is-correct"
                          : option === selectedAnswer
                            ? "is-wrong"
                            : "is-muted"
                        : "";

                    return (
                      <button
                        type="button"
                        key={option}
                        className={`answer-option ${optionState}`}
                        onClick={() => chooseAnswer(option)}
                        disabled={phase === "feedback"}
                        aria-label={`Pilihan ${String.fromCharCode(65 + index)}, ${formatNumber(option)}`}
                      >
                        <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                        <span>{formatNumber(option)}</span>
                        {phase === "feedback" && option === question.answer && <Check size={19} strokeWidth={3} />}
                        {phase === "feedback" && option === selectedAnswer && option !== question.answer && <X size={19} strokeWidth={3} />}
                      </button>
                    );
                  })}
                </div>

                {phase === "feedback" && (
                  <div className={`feedback-box ${lastAnswerCorrect ? "good" : "try-again"}`}>
                    <div className="feedback-icon">{lastAnswerCorrect ? <Check size={19} /> : <Leaf size={19} />}</div>
                    <div>
                      <strong>{feedbackTitle}</strong>
                      <p>{question.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {phase === "complete" && (
              <div className="complete-content panel-content">
                <div className="trophy-medallion"><Trophy size={39} fill="currentColor" /></div>
                <p className="section-kicker">Puncak tercapai</p>
                <h2>Kamu telah menaklukkan pohon pengetahuan!</h2>
                <p className="intro-copy">Kamu berhasil menjawab <strong>{correctCount} soal</strong> dengan tepat dalam perjalanan ini. Terus berlatih agar hitunganmu semakin lincah.</p>
                <button className="primary-action" onClick={startGame}>
                  <RotateCcw size={18} strokeWidth={2.6} />
                  <span>Mulai petualangan baru</span>
                </button>
              </div>
            )}
          </section>

          <aside className="climb-summary" aria-label="Ringkasan perjalanan">
            <div className="summary-card">
              <p>Jawaban tepat</p>
              <strong>{correctCount}</strong>
              <span>buah pengetahuan</span>
            </div>
            <div className="trail-guide">
              <span className="trail-label">Jalur panjat</span>
              {[5, 4, 3, 2, 1].map((trailLevel) => (
                <div key={trailLevel} className={`trail-step ${trailLevel <= level ? "reached" : ""} ${trailLevel === level ? "current" : ""}`}>
                  <span>{trailLevel}</span>
                  <i />
                </div>
              ))}
              <span className="trail-top">Puncak</span>
            </div>
          </aside>
        </div>

        <footer className="game-footer">
          <span><Leaf size={15} /> Satu jawaban tepat, satu dahan lebih tinggi.</span>
          <span className="desktop-only">Bilangan cacah hingga 100.000</span>
        </footer>
      </section>
    </main>
  );
}
