import { Question } from "@/types/dailyQuestion"
import { Answer } from "@/types/questionAnswer"
import { useState } from "react"
import { Pressable, View, Text } from "react-native"

type AnswerCardProps = {
  answer: Answer
}

export default function AnswerCard({answer}: AnswerCardProps){
  const [selected, setSelected] = useState(false);
  return (
    <View>
      <Pressable onPress={() => setSelected(!selected)}>
        <Text>{answer.answer}</Text>
      </Pressable>
    </View>
  )
}