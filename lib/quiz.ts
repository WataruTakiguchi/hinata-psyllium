import type { Color, Member } from "@/data/members";

export type QuizQuestion = {
  memberName: string;
  callName: string;
  correctColors: readonly [Color, Color];
  correctLabel: string;
};

export const shuffle = <T,>(items: T[]): T[] => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

export const createQuestionSequence = (members: Member[], count: number): Member[] => {
  if (members.length === 0) {
    return [];
  }

  const sequence: Member[] = [];
  let pool: Member[] = [];

  while (sequence.length < count) {
    if (pool.length === 0) {
      pool = shuffle(members);
    }

    if (sequence.length > 0 && pool.length > 1) {
      const last = sequence[sequence.length - 1];
      if (pool[0].name === last.name) {
        [pool[0], pool[1]] = [pool[1], pool[0]];
      }
    }

    const next = pool.shift();
    if (next) {
      sequence.push(next);
    }
  }

  return sequence;
};

export const formatColors = (colors: readonly [Color, Color]): string => colors.join("×");

export const createQuizQuestions = (members: Member[], questionCount: number): QuizQuestion[] => {
  const sequence = createQuestionSequence(members, questionCount);

  return sequence.map((member) => ({
    memberName: member.name,
    callName: member.callName,
    correctColors: member.colors,
    correctLabel: formatColors(member.colors),
  }));
};

export const isCorrectAnswer = (
  answer: readonly [Color, Color],
  left: Color,
  right: Color
): boolean => {
  const [a, b] = answer;
  return (left === a && right === b) || (left === b && right === a);
};
