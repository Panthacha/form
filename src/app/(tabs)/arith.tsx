import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Arith() {
  const [x, setX] = useState("");
  const [y, setY] = useState("");
  const [result, setResult] = useState("0");

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Arithmetic Calculator</Text>

      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        value={x}
        onChangeText={(text) => setX(text)}
        placeholder="Enter First Number"
      />

      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        value={y}
        onChangeText={(text) => setY(text)}
        placeholder="Enter Second Number"
      />

      <View style={styles.result}>
        <Text style={styles.resultTitle}>Result</Text>
        <Text style={styles.resultText}>{result}</Text>
      </View>

      <View style={styles.button_pack}>

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#4F46E5" }]}
            onPress={() => {
              setResult(String(Number(x) + Number(y)));
            }}
          >
            <Text style={styles.buttonText}>ADD</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#EF4444" }]}
            onPress={() => {
              setResult(String(Number(x) - Number(y)));
            }}
          >
            <Text style={styles.buttonText}>SUB</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#F59E0B" }]}
            onPress={() => {
              setResult(String(Number(x) * Number(y)));
            }}
          >
            <Text style={styles.buttonText}>MUL</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#8B5CF6" }]}
            onPress={() => {
              setResult(Number(y) !== 0 ? String(Number(x) / Number(y)) : "Error");
            }}
          >
            <Text style={styles.buttonText}>DIV</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.resetButton, { backgroundColor: "#10B981" }]}
          onPress={() => {
            setResult("0");
            setX("");
            setY("");
          }}
        >
          <Text style={styles.buttonText}>RESET</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
    backgroundColor: "#F3F6FB",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 35,
    color: "#4F46E5",
  },

  input: {
    height: 55,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 18,
    elevation: 3,
  },

  result: {
    backgroundColor: "#4F46E5",
    paddingVertical: 25,
    borderRadius: 20,
    alignItems: "center",
    marginVertical: 25,
    elevation: 6,
  },

  resultTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },

  resultText: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "bold",
    marginTop: 10,
  },

  button_pack: {
    flexDirection: "column",
    gap: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },

  button: {
    flex: 1,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    elevation: 5,
  },

  resetButton: {
    width: "100%",
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    elevation: 5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 18,
  },
});