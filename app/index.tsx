import ThemeBottom from "@/components/ThemeBottom";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/theme";
import { useCalculator } from "@/hooks/useCalculator";
import { globalStyles } from "@/styles/global-styles";
import React from "react";
import { View } from "react-native";

const Calculator = () => {
  const { formula, buildNumber, clear, toggleSign, deleteLast, prevNumber, divideOperation, multiplyOperation, addOperation, subtractOperation, calculateResult, calResult } =
    useCalculator();
  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 40, paddingBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>
        {formula === prevNumber ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{prevNumber} </ThemeText>
        )}
      </View>

      <View style={globalStyles.row}>
        <ThemeBottom
          label="C"
          blackText
          color={Colors.lightGray}
          onPress={clear}
        />
        <ThemeBottom
          label="+/-"
          blackText
          color={Colors.lightGray}
          onPress={toggleSign}
        />
        <ThemeBottom
          label="del"
          blackText
          color={Colors.lightGray}
          onPress={deleteLast}
        />
        <ThemeBottom
          label="/"
          color={Colors.orange}
          onPress={divideOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <ThemeBottom label="7" onPress={() => buildNumber("7")} />
        <ThemeBottom label="8" onPress={() => buildNumber("8")} />
        <ThemeBottom label="9" onPress={() => buildNumber("9")} />
        <ThemeBottom
          label="x"
          color={Colors.orange}
          onPress={multiplyOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <ThemeBottom label="4" onPress={() => buildNumber("4")} />
        <ThemeBottom label="5" onPress={() => buildNumber("5")} />
        <ThemeBottom label="6" onPress={() => buildNumber("6")} />
        <ThemeBottom
          label="-"
          color={Colors.orange}
          onPress={subtractOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <ThemeBottom label="1" onPress={() => buildNumber("1")} />
        <ThemeBottom label="2" onPress={() => buildNumber("2")} />
        <ThemeBottom label="3" onPress={() => buildNumber("3")} />
        <ThemeBottom
          label="+"
          color={Colors.orange}
          onPress={addOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <ThemeBottom label="0" doubleSize onPress={() => buildNumber("0")} />
        <ThemeBottom label="." onPress={() => buildNumber(".")} />
        <ThemeBottom
          label="="
          color={Colors.orange}
          onPress={calResult}
        />
      </View>
    </View>
  );
};

export default Calculator;
