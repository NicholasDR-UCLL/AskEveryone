import { Answer } from "./questionAnswer";

export type Question = {
  id: number;
  question: string;
  answers: Answer[];
  day_of_question: undefined | string;
};
