import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function Summary({ route }) {
  const { data, answers } = route.params;

  let score = 0;

  const isCorrect = (correct, answer) => {
    if (Array.isArray(correct)) {
      return (
        Array.isArray(answer) &&
        correct.length === answer.length &&
        correct.every((v) => answer.includes(v))
      );
    }
    return correct === answer;
  };

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.container}>
        {data.map((q, i) => {
          const correct = isCorrect(q.correct, answers[i]);
          if (correct) score++;

          return (
            <View key={i} style={styles.card}>
              <Text style={styles.question}>{q.prompt}</Text>

              {q.choices.map((choice, idx) => {
                const userPicked = Array.isArray(answers[i])
                  ? answers[i].includes(idx)
                  : answers[i] === idx;

                const isRight = Array.isArray(q.correct)
                  ? q.correct.includes(idx)
                  : q.correct === idx;

                return (
                  <Text
                    key={idx}
                    style={[
                      styles.choice,
                      userPicked && isRight && styles.correct,
                      userPicked && !isRight && styles.incorrect,
                    ]}
                  >
                    {choice}
                  </Text>
                );
              })}
            </View>
          );
        })}

        {/* SCORE */}
        <View style={styles.scoreBox}>
          <Text testID="total" style={styles.score}>
            Score: {score} / {data.length}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: "#f2f2f2",
  },
  container: {
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "85%",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20, 
    elevation: 2,
  },
  question: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  choice: {
    marginVertical: 2,
  },
  correct: {
    fontWeight: "bold",
    color: "green",
  },
  incorrect: {
    textDecorationLine: "line-through",
    color: "red",
  },
  scoreBox: {
    marginTop: 20,
    padding: 20,
    backgroundColor: "#6c4eff",
    borderRadius: 10,
  },
  score: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
});