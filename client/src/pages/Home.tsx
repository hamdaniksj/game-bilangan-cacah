// Kanopi Eksplorer: kartu jurnal hangat dan indikator pohon membuat kemajuan matematika terasa nyata.

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  Flame,
  Gem,
  Infinity,
  Leaf,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import GameCanvas from "@/components/GameCanvas";
import { createRandomQuestion, formatNumber, type Question } from "@/game/questions";

const LOGO = "/manus-storage/tunas-logo_4ba7bd6e.png";
const JOURNAL_ART = "/manus-storage/jurnal-matematika_56f48041.png";

type GamePhase = "intro" | "ready" | "feedback";

function getDemoMode() {
  return new URLSearchParams(window.location.search).has("demo");
}

export default function Home() {
  const demo = useMemo(getDemoMode, []);
  const [phase, setPhase] = useState<GamePhase>(demo ? "ready" : "intro");
  const [level, setLevel] = useState(demo ? 3 : 1);
  const [question, setQuestion] = useState<Question>(() => createRandomQuestion(demo ? 3 : 1));
  const [correctCount, setCorrectCount] = useState(demo ? 2 : 0);
  const [score, setScore] = useState(demo ? 325 : 0);
  const [combo, setCombo] = useState(demo ? 2 : 0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const timerRef = useRef<number | null>(null);
  const canopy = Math.floor((level - 1) / 5) + 1;
  const branch = ((level - 1) % 5) + 1;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const startGame = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase("ready");
    setLevel(1);
    setQuestion(createRandomQuestion(1));
    setCorrectCount(0);
    setScore(0);
    setCombo(0);
    setSelectedAnswer(null);
    setLastAnswerCorrect(null);
  };

  const advanceQuestion = (targetLevel: number) => {
    setQuestion(createRandomQuestion(targetLevel));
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
      const newLevel = level + 1;
      const newCombo = combo + 1;
      setCorrectCount((count) => count + 1);
      setScore((currentScore) => currentScore + 100 + combo * 25);
      setCombo(newCombo);
      setLevel(newLevel);
      timerRef.current = window.setTimeout(() => {
        advanceQuestion(newLevel);
      }, 1400);
      return;
    }

    const newLevel = Math.max(1, level - 1);
    setCombo(0);
    setLevel(newLevel);
    timerRef.current = window.setTimeout(() => advanceQuestion(newLevel), 1550);
  };

  const feedbackTitle = lastAnswerCorrect
    ? combo + 1 >= 5 && (combo + 1) % 5 === 0
      ? "Hebat! Kamu menemukan kanopi baru!"
      : "Tepat! Kamu naik satu dahan."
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
          <div className="header-badge" aria-label={`Level saat ini ${level}, kanopi ${canopy}`}>
            <Infinity size={16} strokeWidth={2.7} />
            <span>Level {level}</span>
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
                  Setiap soal dibuat acak, jadi petualanganmu selalu berbeda. Jawaban benar membawamu naik tanpa batas; jika belum tepat, kamu turun satu dahan lalu mendapat tantangan baru.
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
                  <span className="question-counter">{question.difficulty}</span>
                </div>
                <p className="section-kicker">Soal tantangan</p>
                <h2 className={question.kind === "Soal cerita" ? "story-question" : "math-question"}>
                  {question.prompt}
                </h2>
                <p className="choose-prompt">Pilih jawaban yang paling tepat.</p>

                <div className="playful-status" aria-label={`Kombo jawaban tepat ${combo}`}>
                  <span><Flame size={16} fill="currentColor" /> Kombo {combo}</span>
                  <span><Gem size={15} fill="currentColor" /> +{100 + combo * 25} poin bila benar</span>
                </div>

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
                    {lastAnswerCorrect && <div className="fruit-burst" aria-hidden="true"><i /><i /><i /></div>}
                  </div>
                )}
              </div>
            )}
          </section>

          <aside className="climb-summary" aria-label="Ringkasan perjalanan">
            <div className="summary-card">
              <p>Jawaban tepat</p>
              <strong>{correctCount}</strong>
              <span>buah pengetahuan</span>
            </div>
            <div className="score-card">
              <Sparkles size={16} />
              <div><span>Poin jelajah</span><strong>{formatNumber(score)}</strong></div>
            </div>
            <div className="trail-guide">
              <span className="trail-label">Kanopi {canopy}</span>
              {[5, 4, 3, 2, 1].map((trailLevel) => (
                <div key={trailLevel} className={`trail-step ${trailLevel <= branch ? "reached" : ""} ${trailLevel === branch ? "current" : ""}`}>
                  <span>{trailLevel === 5 ? <Infinity size={14} /> : trailLevel}</span>
                  <i />
                </div>
              ))}
              <span className="trail-top">Terus tumbuh</span>
            </div>
          </aside>
        </div>

        <footer className="game-footer">
          <span><Leaf size={15} /> Setiap dahan menghadirkan soal acak baru.</span>
          <span className="desktop-only">Level tak terbatas · Bilangan hingga 100.000</span>
        </footer>
      </section>
    </main>
  );
}
