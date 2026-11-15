import { useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";

export default function App() {
  const [item, setItem] = useState("");
  const [tasks, setTasks] = useState([]);

  function handlePlus() {
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Math.random().toString(), value: item },
    ]);
    setItem("");
  }

  function handleMinus() {
    setTasks((currentTasks) => currentTasks.slice(0, -1));
  }

  function handleClearTasks() {
    setTasks([]);
  }

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.nazov}>Počitadlo objednavok</Text>
        <Text style={tasks.length > 4 ? styles.viac : styles.menej}>
          {" "}
          {tasks.length}{" "}
        </Text>

        <View style={styles.buttons}>
          <Pressable
            style={[styles.button, tasks.length === 0 && styles.disabledButton]}
            onPress={handleMinus}
            disabled={tasks.length === 0}
          >
            <Text style={styles.buttonText}>-</Text>
          </Pressable>

          <Pressable style={styles.button} onPress={handlePlus}>
            <Text style={styles.buttonText}>+</Text>
          </Pressable>
        </View>
        <Pressable style={styles.button} onPress={handleClearTasks}>
          <Text style={styles.buttonText}>Vynulovať</Text>
        </Pressable>

        {tasks.length > 4 && (
          <Text style={{ color: "red", fontSize: 20, textAlign: "center" }}>
            Dosiahnuty limit!
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  nazov: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2196F3",
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 10,
    minWidth: 80,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },
  disabledButton: {
    backgroundColor: "#cccccc",
  },
  viac: {
    color: "#ff0000",
    fontSize: 80,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  menej: {
    fontSize: 80,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
});
