"use client";

import { useEffect, useState } from "react";
import { members, type Color } from "@/data/members";
import { COLOR_HEX } from "@/lib/colors";
import { nextColor, prevColor, setPastelBlue } from "@/lib/penlight";
import {
  createQuizQuestions,
  isCorrectAnswer,
  type QuizQuestion,
} from "@/lib/quiz";
import SiteNav from "@/components/SiteNav";

const QUESTION_COUNT = 10;

type PenlightProps = {
  label: string;
  color: Color;
  onPrev: () => void;
  onNext: () => void;
  onCenter: () => void;
};

const Penlight = ({
  label,
  color,
  onPrev,
  onNext,
  onCenter,
}: PenlightProps) => (
  <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-sm">
    <span className="text-xs font-semibold text-slate-400">{label}</span>
    <div
      className="flex h-24 w-10 items-center justify-center rounded-full border border-slate-200"
      style={{
        backgroundColor: COLOR_HEX[color],
        boxShadow: `0 0 18px ${COLOR_HEX[color]}`,
      }}
    />
    <span className="text-xs font-semibold text-slate-600">{color}</span>
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-sky-300 hover:text-sky-600"
        onClick={onPrev}
      >
        左
      </button>
      <button
        type="button"
        className="rounded-full bg-[#8ac5ff] px-3 py-1 text-xs font-semibold text-white transition hover:bg-[#6fb5ff]"
        onClick={onCenter}
      >
        中央
      </button>
      <button
        type="button"
        className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-sky-300 hover:text-sky-600"
        onClick={onNext}
      >
        右
      </button>
    </div>
  </div>
);

export default function Quiz() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [answerResult, setAnswerResult] = useState<boolean | null>(null);
  const [leftColor, setLeftColor] = useState<Color>(() => setPastelBlue());
  const [rightColor, setRightColor] = useState<Color>(() => setPastelBlue());

  useEffect(() => {
    const activeMembers = members.filter((member) => member.status === "現役");
    setQuestions(createQuizQuestions(activeMembers, QUESTION_COUNT));
  }, []);

  const current = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;
  const showFinal = isAnswered && isLast;
  const isCorrect = answerResult === true;

  if (!current) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-slate-600">メンバーデータがありません。</p>
      </div>
    );
  }

  const handleAnswer = () => {
    if (isAnswered) {
      return;
    }
    setIsAnswered(true);
    const result = isCorrectAnswer(
      current.correctColors,
      leftColor,
      rightColor
    );
    setAnswerResult(result);
    if (result) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!isAnswered || isLast) {
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setIsAnswered(false);
    setAnswerResult(null);
    setLeftColor(setPastelBlue());
    setRightColor(setPastelBlue());
  };

  const handleRestart = () => {
    setQuestions(createQuizQuestions(members, QUESTION_COUNT));
    setCurrentIndex(0);
    setScore(0);
    setIsAnswered(false);
    setAnswerResult(null);
    setLeftColor(setPastelBlue());
    setRightColor(setPastelBlue());
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <SiteNav />
        <header className="flex flex-col gap-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 sm:px-5">
            <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
              日向坂46サイリウムカラー暗記クイズ
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              ペンライトを操作して、メンバーのサイリウムカラーを当てる学習クイズです。
            </p>
          </div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Question {currentIndex + 1} / {questions.length}
          </p>
          <h2 className="text-2xl font-semibold text-slate-900">
            {current.memberName}（{current.callName}）のサイリウムカラーは?
          </h2>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-sky-500 transition-all"
              style={{
                width: `${((currentIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          <Penlight
            label="左ペンライト"
            color={leftColor}
            onPrev={() => setLeftColor((prev) => prevColor(prev))}
            onNext={() => setLeftColor((prev) => nextColor(prev))}
            onCenter={() => setLeftColor(setPastelBlue())}
          />
          <Penlight
            label="右ペンライト"
            color={rightColor}
            onPrev={() => setRightColor((prev) => prevColor(prev))}
            onNext={() => setRightColor((prev) => nextColor(prev))}
            onCenter={() => setRightColor(setPastelBlue())}
          />
        </div>

        {isAnswered && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            {isCorrect ? `正解! ${current.correctLabel}` : "不正解。"}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-500">
            スコア: {score} / {questions.length}
          </p>
          <div className="flex items-center gap-3">
            {!showFinal && (
              <>
                {!isAnswered && (
                  <button
                    type="button"
                    className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-600"
                    onClick={handleAnswer}
                  >
                    回答する
                  </button>
                )}
                {isAnswered && (
                  <button
                    type="button"
                    className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                    onClick={handleNext}
                  >
                    次へ
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {showFinal && (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
            <p className="text-lg font-semibold">10問終了!</p>
            <p className="text-3xl font-bold text-slate-900">
              {score} / {questions.length}
            </p>
            <button
              type="button"
              className="rounded-full bg-sky-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
              onClick={handleRestart}
            >
              もう一度
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
