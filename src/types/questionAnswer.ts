import { Question } from "./dailyQuestion";

export type Answer = {
  id: number;
  answer: string;
  selectable: boolean;
  visible: boolean;
};
