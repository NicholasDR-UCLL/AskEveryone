import { Question } from "@/types/dailyQuestion";
import { Answer } from "@/types/questionAnswer";

export const questions: Question[] = [
  { id: 1, question: "A or B", answers: [
    {id: 1, answer: "A", selectable: true, visible: true},
    {id: 2, answer: "B", selectable: true, visible: true}], day_of_question: Date.now().toLocaleString()},
  { id: 1, question: "A or B or C", answers: [
    {id: 1, answer: "A", selectable: true, visible: true},
    {id: 2, answer: "B", selectable: true, visible: true},
    {id: 3, answer: "C", selectable: true, visible: true}], day_of_question: Date.now().toLocaleString()},
  { id: 1, question: "A or B or C or D", answers: [
    {id: 1, answer: "A", selectable: true, visible: true},
    {id: 2, answer: "B", selectable: true, visible: true},
    {id: 3, answer: "C", selectable: true, visible: true},
    {id: 4, answer: "D", selectable: true, visible: true}], day_of_question: Date.now().toLocaleString()},
  { id: 1, question: "A or B or C or D or E", answers: [
    {id: 1, answer: "A", selectable: true, visible: true},
    {id: 2, answer: "B", selectable: true, visible: true},
    {id: 3, answer: "C", selectable: true, visible: true},
    {id: 4, answer: "D", selectable: true, visible: true},
    {id: 5, answer: "E", selectable: true, visible: true}], day_of_question: Date.now().toLocaleString()},
]