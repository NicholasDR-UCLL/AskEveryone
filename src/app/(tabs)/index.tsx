import { Text, View, StyleSheet } from "react-native";
import { questions } from "@/data/mockQuestions";
import AnswerCard from "@/components/AnswerCard";

export default function Index() {
  return (
    <View style={styles.container}>
      <View>
        <Text>Vraag van de dag:</Text>
        <Text>{questions[0].question}</Text>
      </View>
      <View>
        {questions[0].answers.map((answer) =>
          <AnswerCard key={answer.id} answer={answer}/>)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#ccc"
  },
});
