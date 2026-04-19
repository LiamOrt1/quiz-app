import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { ButtonGroup } from "@rneui/themed";

export default function Question({ route, navigation }) {
  const { data, index, answers } = route.params;
  const question = data[index];

  const [selected, setSelected] = useState(
    question.type === "multiple-answer" ? [] : null
  );

  const handleSelect = (value) => {
    if (question.type === "multiple-answer") {
      if (selected.includes(value)) {
        setSelected(selected.filter((v) => v !== value));
      } else {
        setSelected([...selected, value]);
      }
    } else {
      setSelected(value);
    }
  };

  const nextQuestion = () => {
    const updatedAnswers = [...answers, selected];

    if (index + 1 < data.length) {
      navigation.push("Question", {
        data,
        index: index + 1,
        answers: updatedAnswers,
      });
    } else {
      navigation.navigate("Summary", {
        data,
        answers: updatedAnswers,
      });
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.question}>{question.prompt}</Text>

        <ButtonGroup
          buttons={question.choices}
          vertical
          testID="choices"
          onPress={handleSelect}
          selectedIndexes={
            question.type === "multiple-answer"
              ? selected
              : selected !== null
              ? [selected]
              : []
          }
          containerStyle={styles.buttonGroup}
          selectedButtonStyle={{ backgroundColor: "#d6c9ff" }}
        />

        <View style={styles.buttonWrapper}>
          <Button
            title="Next"
            testID="next-question"
            onPress={nextQuestion}
            color="#6c4eff"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "70%",
    maxWidth: 400,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    elevation: 3,
  },
  question: {
    fontSize: 18,
    marginBottom: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonGroup: {
    marginBottom: 20,
  },
  buttonWrapper: {
    marginTop: 10,
  },
});