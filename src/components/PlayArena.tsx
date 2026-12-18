import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Coins,
  Flame,
  Gem,
  HelpCircle,
  Keyboard,
  LayoutGrid,
  RotateCcw,
  Sparkles,
  Star,
  Timer,
} from 'lucide-react';
import { generateQuestion } from '../curriculum/generators';
import { Difficulty, LevelDefinition, MathQuestion } from '../curriculum/types';
import { WORKED_EXAMPLES } from '../curriculum/workedExamples';
import { useGame } from '../store/gameStore';
import { soundFX } from '../utils/sound';
import { MathDiagram } from './MathDiagram';
import { ProNumpad } from './ProNumpad';
import { PlayMode } from './WorldMap';

interface PlayArenaProps {
  level: LevelDefinition;
  mode: PlayMode;
  onExit: () => void;
  onVisitRoom: () => void;
}

interface MissedItem {
  question: MathQuestion;
  chosen: string;
}

const ROUND_SECONDS = 60;
const LEARN_GOAL = 8;

export const PlayArena: React.FC<PlayArenaProps> = ({ level, mode, onExit, onVisitRoom }) => {
  const { state, dispatch } = useGame();
  const isLearn = mode === 'learn';

  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [elapsedLearn, setElapsedLearn] = useState(0);
  const [question, setQuestion] = useState<MathQuestion>(() => generateQuestion(level.generatorId, 1));
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showExample, setShowExample] = useState(isLearn);
  const [useNumpad, setUseNumpad] = useState(false);
  const [numpadVal, setNumpadVal] = useState('');
  const [feedback, setFeedback] = useState<{ selected: string; isCorrect: boolean } | null>(null);
  const [floatingPop, setFloatingPop] = useState<{ id: number; text: string; isPenalty?: boolean } | null>(null);
  const [missed, setMissed] = useState<MissedItem[]>([]);
  const [showMistakes, setShowMistakes] = useState(false);
  const [finished, setFinished] = useState(false);
  const [rewardSummary, setRewardSummary] = useState<{ coins: number; gems: number; stars: number; spamBlocked: boolean } | null>(null);

  const popIdRef = useRef(0);

  useEffect(() => {
    soundFX.muted = state.muted;
  }, [state.muted]);

  const multiplier = combo >= 8 ? 5 : combo >= 5 ? 3 : combo >= 2 ? 2 : 1;
  const isFever = multiplier >= 3;

  const finishRound = useCallback(
    (finalScore = score, finalCorrect = correctCount, finalTotal = totalCount, finalMaxCombo = maxCombo) => {
      if (finished) return;
      setFinished(true);
      soundFX.playRoundEnd();

      const acc = finalTotal > 0 ? finalCorrect / finalTotal : 0;
      const spamBlocked = !isLearn && finalTotal >= 4 && acc < 0.45;
      const rawCoins = Math.max(15, Math.round(finalScore / 12) + finalCorrect * 4);
      const coins = spamBlocked ? Math.max(5, Math.round(rawCoins * 0.25)) : rawCoins;
      const gems = spamBlocked ? 0 : finalMaxCombo >= 5 ? 2 : finalCorrect >= 8 ? 1 : 0;
      const stars = spamBlocked
        ? 0
        : finalCorrect >= 12 && acc >= 0.85
          ? 3
          : finalCorrect >= 7 && acc >= 0.7
            ? 2
            : finalCorrect >= 3
              ? 1
              : 0;

      setRewardSummary({ coins, gems, stars, spamBlocked });
      dispatch({
        type: 'COMPLETE_ROUND',
        payload: {
          levelId: level.id,
          score: finalScore,
          maxCombo: finalMaxCombo,
          correct: finalCorrect,
          total: finalTotal,
          coinsEarned: coins,
          gemsEarned: gems,
          secondsPlayed: isLearn ? Math.max(1, elapsedLearn) : Math.max(1, ROUND_SECONDS - Math.max(0, timeLeft)),
        },
      });
    },
    [finished, score, correctCount, maxCombo, totalCount, dispatch, level.id, timeLeft, isLearn, elapsedLearn],
  );

  useEffect(() => {
    if (finished) return;
    if (!isLearn && timeLeft <= 0) {
      finishRound();
      return;
    }
    const timer = window.setInterval(() => {
      if (isLearn) {
        setElapsedLearn((s) => s + 1);
      } else {
        setTimeLeft((t) => t - 1);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timeLeft, finished, finishRound, isLearn]);

  const loadNextQuestion = useCallback(
    (nextCombo: number, nextTotal: number, nextScore: number, nextCorrect: number, nextMaxCombo: number) => {
      if (isLearn && nextTotal >= LEARN_GOAL) {
        finishRound(nextScore, nextCorrect, nextTotal, nextMaxCombo);
        return;
      }
      const diff: Difficulty = nextCombo >= 6 ? 3 : nextCombo >= 3 ? 2 : 1;
      setQuestion(generateQuestion(level.generatorId, diff));
      setShowHint(false);
      setFeedback(null);
      setNumpadVal('');
    },
    [level.generatorId, isLearn, finishRound],
  );

  const handleAnswer = useCallback(
    (option: string, fromNumpad = false) => {
      if (feedback || finished) return;
      const normalized = option.trim();
      const isCorrect =
        normalized === question.correctAnswer ||
        (Number.isFinite(Number(normalized)) &&
          Number.isFinite(Number(question.correctAnswer)) &&
          Number(normalized) === Number(question.correctAnswer));

      setFeedback({ selected: normalized, isCorrect });
      const nextTotal = totalCount + 1;
      setTotalCount(nextTotal);
      popIdRef.current += 1;

      if (isCorrect) {
        const nextCombo = combo + 1;
        const nextMaxCombo = Math.max(maxCombo, nextCombo);
        const nextCorrect = correctCount + 1;
        const nextMult = nextCombo >= 8 ? 5 : nextCombo >= 5 ? 3 : nextCombo >= 2 ? 2 : 1;
        const basePts = 25 * nextMult;
        const pts = fromNumpad ? Math.round(basePts * 1.5) : basePts;
        const nextScore = score + pts;

        setCombo(nextCombo);
        setMaxCombo(nextMaxCombo);
        setCorrectCount(nextCorrect);
        setScore(nextScore);
        setFloatingPop({
          id: popIdRef.current,
          text: nextCombo === 5 ? `🔥 FEVER +${pts}!` : fromNumpad ? `⌨️ +${pts}!` : `+${pts}`,
        });
        if (nextCombo === 5) {
          soundFX.playFever();
        } else {
          soundFX.playCorrect(nextCombo);
        }
        window.setTimeout(() => loadNextQuestion(nextCombo, nextTotal, nextScore, nextCorrect, nextMaxCombo), 420);
      } else {
        setCombo(0);
        if (!isLearn) {
          setTimeLeft((t) => Math.max(0, t - 2));
        }
        setMissed((prev) => [...prev, { question, chosen: normalized }]);
        setFloatingPop({ id: popIdRef.current, text: isLearn ? 'Check steps' : '-2s', isPenalty: true });
        soundFX.playWrong();
        window.setTimeout(
          () => loadNextQuestion(0, nextTotal, score, correctCount, maxCombo),
          isLearn ? 1500 : 950,
        );
      }
    },
    [feedback, finished, question, totalCount, combo, maxCombo, correctCount, score, isLearn, loadNextQuestion],
  );

  // Keyboard shortcuts 1-4 when in multiple-choice mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished || feedback || (useNumpad && question.supportsNumericInput)) return;
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx !== -1 && question.options[idx]) {
        handleAnswer(question.options[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, feedback, useNumpad, question.supportsNumericInput, question.options, handleAnswer]);

  const handleRestart = () => {
    setTimeLeft(ROUND_SECONDS);
    setElapsedLearn(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setCorrectCount(0);
    setTotalCount(0);
    setShowHint(false);
    setFeedback(null);
    setNumpadVal('');
    setFloatingPop(null);
    setMissed([]);
    setShowMistakes(false);
    setFinished(false);
    setRewardSummary(null);
    setQuestion(generateQuestion(level.generatorId, 1));
  };

  if (finished && rewardSummary) {
    const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    return (
      <div className="animate-pop mx-auto max-w-md space-y-4 py-3">
        <div className="rounded-3xl border border-fuchsia-400/30 bg-gradient-to-b from-fuchsia-600/25 via-[#1c1830] to-[#161324] p-6 text-center shadow-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-fuchsia-300">
            {level.topic} {isLearn ? 'Practice' : 'Rush'} Complete!
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-white">{score.toLocaleString()} pts</h1>

          <div className="mt-4 flex justify-center gap-2">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`h-9 w-9 transition ${
                  n <= rewardSummary.stars
                    ? 'fill-amber-300 text-amber-300 drop-shadow-[0_0_12px_rgba(252,211,77,0.6)]'
                    : 'text-white/15'
                }`}
              />
            ))}
          </div>

          {rewardSummary.spamBlocked && (
            <p className="mt-3 rounded-xl border border-amber-400/30 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-200">
              Slow down to speed up! Accuracy under 45% reduces coin &amp; gem payouts.
            </p>
          )}

          <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-2xl bg-white/5 p-3">
              <p className="text-[11px] font-semibold text-slate-400">Solved</p>
              <p className="mt-0.5 text-lg font-bold text-white">{correctCount}/{totalCount}</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-3">
              <p className="text-[11px] font-semibold text-slate-400">Accuracy</p>
              <p className="mt-0.5 text-lg font-bold text-cyan-300">{accuracy}%</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-3">
              <p className="text-[11px] font-semibold text-slate-400">Max Combo</p>
              <p className="mt-0.5 text-lg font-bold text-amber-300">{maxCombo}x</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3.5 py-1.5 text-sm font-bold text-amber-300 border border-amber-400/25">
              <Coins className="h-4 w-4" aria-hidden="true" />
              +{rewardSummary.coins}
            </div>
            {rewardSummary.gems > 0 && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 px-3.5 py-1.5 text-sm font-bold text-cyan-300 border border-cyan-400/25">
                <Gem className="h-4 w-4" aria-hidden="true" />
                +{rewardSummary.gems}
              </div>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-indigo-500 px-4 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110 active:scale-95"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Play Again
            </button>
            <button
              type="button"
              onClick={onVisitRoom}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-white/15 active:scale-95"
            >
              <Sparkles className="h-4 w-4 text-fuchsia-300" aria-hidden="true" />
              Spend Coins
            </button>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="mt-3 w-full rounded-xl py-2 text-xs font-semibold text-slate-400 hover:text-white"
          >
            Back to Worlds
          </button>
        </div>

        {missed.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <button
              type="button"
              onClick={() => setShowMistakes((s) => !s)}
              className="flex w-full items-center justify-between text-xs font-bold text-slate-200"
            >
              <span>Review {missed.length} Missed {missed.length === 1 ? 'Question' : 'Questions'}</span>
              {showMistakes ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {showMistakes && (
              <div className="mt-3 space-y-2.5">
                {missed.map((m, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-black/25 p-3 text-left text-xs">
                    <p className="font-semibold text-slate-300">
                      {m.question.prompt}{' '}
                      {m.question.expression && <span className="font-math text-white">{m.question.expression}</span>}
                    </p>
                    <p className="mt-1 text-rose-300">
                      You picked: <span className="font-math">{m.chosen}</span> • Correct:{' '}
                      <span className="font-math font-bold text-emerald-300">{m.question.correctAnswer}</span>
                    </p>
                    <p className="mt-1 text-slate-400">{m.question.explanation}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  const pct = isLearn ? (totalCount / LEARN_GOAL) * 100 : (timeLeft / ROUND_SECONDS) * 100;
  const workedExample = WORKED_EXAMPLES[question.topicId];
  const canNumpad = Boolean(question.supportsNumericInput);

  return (
    <div className="relative mx-auto max-w-md space-y-3.5 pb-4">
      {floatingPop && (
        <div
          key={floatingPop.id}
          className={`animate-float-up pointer-events-none absolute left-1/2 top-16 z-30 rounded-full px-3 py-1 text-sm font-black shadow-lg ${
            floatingPop.isPenalty
              ? 'bg-rose-500 text-white'
              : 'bg-gradient-to-r from-amber-300 to-fuchsia-400 text-slate-950'
          }`}
        >
          {floatingPop.text}
        </div>
      )}

      {/* Top HUD */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          aria-label="Exit round"
          className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-slate-300 hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Quit
        </button>

        <div className="flex items-center gap-1.5">
          {canNumpad && (
            <button
              type="button"
              onClick={() => {
                setUseNumpad((n) => !n);
                setNumpadVal('');
              }}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition ${
                useNumpad
                  ? 'border-cyan-400/50 bg-cyan-400/20 text-cyan-200'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {useNumpad ? <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" /> : <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />}
              {useNumpad ? 'Choices' : 'Type (+50%)'}
            </button>
          )}

          <div
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold transition ${
              isFever
                ? 'animate-fever bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-slate-950'
                : 'bg-white/10 text-amber-300'
            }`}
          >
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            {multiplier}x
          </div>
          <div className="rounded-xl bg-white/10 px-2.5 py-1 text-sm font-bold text-white">
            {score}
          </div>
        </div>
      </div>

      {/* Progress / Timer Bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-slate-400">
            {level.title} {isLearn ? '• Chill Learn' : ''}
          </span>
          {isLearn ? (
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {totalCount}/{LEARN_GOAL}
            </span>
          ) : (
            <span className={`inline-flex items-center gap-1 ${timeLeft <= 10 ? 'text-rose-400 animate-pulse' : 'text-cyan-300'}`}>
              <Timer className="h-3.5 w-3.5" aria-hidden="true" />
              {timeLeft}s
            </span>
          )}
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isLearn
                ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                : timeLeft <= 10
                  ? 'bg-rose-500'
                  : isFever
                    ? 'bg-gradient-to-r from-fuchsia-400 via-pink-400 to-cyan-300'
                    : 'bg-gradient-to-r from-fuchsia-500 to-indigo-400'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Worked Example Card (Chill Learn Mode) */}
      {isLearn && workedExample && (
        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-left">
          <button
            type="button"
            onClick={() => setShowExample((s) => !s)}
            className="flex w-full items-center justify-between text-xs font-bold text-emerald-200"
          >
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              How to Solve: {workedExample.title}
            </span>
            {showExample ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {showExample && (
            <div className="mt-2 space-y-1 text-xs text-slate-200">
              <p className="font-math font-bold text-white">{workedExample.example}</p>
              {workedExample.steps.map((st, idx) => (
                <p key={idx} className="text-slate-300">
                  {idx + 1}. {st}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Question Card */}
      <div
        key={question.id}
        className={`animate-pop rounded-3xl border p-5 text-center shadow-xl transition ${
          feedback && !feedback.isCorrect ? 'animate-shake ' : ''
        }${
          isFever
            ? 'border-fuchsia-400/50 bg-gradient-to-b from-fuchsia-950/50 to-[#19152a]'
            : 'border-white/10 bg-[#1b182a]'
        }`}
      >
        <p className="text-sm font-semibold text-slate-300">{question.prompt}</p>
        {question.diagram && <MathDiagram diagram={question.diagram} />}
        {question.expression && (
          <div className="font-math mt-3 rounded-2xl bg-black/30 px-4 py-4 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {question.expression}
          </div>
        )}

        <div className="mt-3.5">
          {feedback && !feedback.isCorrect ? (
            <p className="rounded-xl border border-rose-400/30 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-200">
              Answer: <strong className="text-white">{question.correctAnswer}</strong> — {question.explanation}
            </p>
          ) : showHint ? (
            <p className="rounded-xl border border-amber-400/30 bg-amber-500/15 px-3 py-2 text-xs font-medium text-amber-200">
              💡 {question.hint}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-slate-400 hover:bg-white/5 hover:text-amber-300"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Need a hint?
            </button>
          )}
        </div>
      </div>

      {/* Answer Input: Pro Numpad OR 2x2 Multiple Choice */}
      {useNumpad && canNumpad ? (
        <ProNumpad
          value={numpadVal}
          onChange={setNumpadVal}
          onSubmit={() => handleAnswer(numpadVal, true)}
          disabled={Boolean(feedback)}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {question.options.map((opt) => {
            const isSelected = feedback?.selected === opt;
            const isRightOption = opt === question.correctAnswer;

            let btnStyle = 'border-white/15 bg-white/[0.06] text-white hover:border-fuchsia-400/60 hover:bg-white/[0.11]';
            if (feedback) {
              if (isRightOption) {
                btnStyle = 'border-emerald-400 bg-emerald-500/25 text-emerald-100';
              } else if (isSelected && !feedback.isCorrect) {
                btnStyle = 'border-rose-400 bg-rose-500/25 text-rose-100';
              } else {
                btnStyle = 'border-white/5 bg-white/[0.02] text-slate-500';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() => handleAnswer(opt)}
                className={`font-math min-h-[4.25rem] rounded-2xl border px-3 py-4 text-lg font-bold transition active:scale-95 ${btnStyle}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
