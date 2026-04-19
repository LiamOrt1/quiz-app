import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Question from "./components/Question";
import Summary from "./components/Summary";

const Stack = createNativeStackNavigator();

export default function App() {
  const data = [

    {
      prompt: "True or False: Liverpool Football Club is the best in the world",
      type: "true/false",
      choices: ["True", "False"],
      correct: 0,
    },

    {
      prompt: "Who is the best Premier League winger currently playing? (Hint: he is also the best PL winger/player of all time)",
      type: "multiple-choice",
      choices: ["Bukayo Saka", "Rayan Cherki", "Mohammed Salah", "Cole Palmer"],
      correct: 2,
    }, 

    {
      prompt: "Which members of Liverpool Football Club need to be kicked out because they hold the team back? Select all correct choices.",
      type: "multiple-answer",
      choices: ["Mohammed Salah", "Dominik Szoboszlai", "Cody Gakpo", "Arne Slot", "Ryan Gravenberch", "Wataru Endo"],
      correct: [2, 3],
    },

  ];

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Question"
          component={Question}
          initialParams={{ data, index: 0, answers: [] }}
        />
        <Stack.Screen name="Summary" component={Summary} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Answer Key:
// 1) True, 0
// 2) Mohammed Salah, 2
// 3) Cody Gakpo & Arne Slot, 2 & 3