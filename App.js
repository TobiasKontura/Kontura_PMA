import { useState, useEffect } from "react";
import { obce } from "./data/obce";
import {
  Button,
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
} from "react-native";

export default function App() {
  const [obec, setObec] = useState(obce);
  const [item, setItem] = useState("");

  function upravText(text) {
    return text
      .toLowerCase()
      .trim()
      .replaceAll("á", "a")
      .replaceAll("ä", "a")
      .replaceAll("č", "c")
      .replaceAll("ď", "d")
      .replaceAll("é", "e")
      .replaceAll("í", "i")
      .replaceAll("ľ", "l")
      .replaceAll("ĺ", "l")
      .replaceAll("ň", "n")
      .replaceAll("ó", "o")
      .replaceAll("ô", "o")
      .replaceAll("ŕ", "r")
      .replaceAll("š", "s")
      .replaceAll("ť", "t")
      .replaceAll("ú", "u")
      .replaceAll("ý", "y")
      .replaceAll("ž", "z");
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      console.log("Filtrujem:", item);

      const filteredTasks = obce.filter((task) =>
        upravText(task.nazov).includes(upravText(item)),
      );

      setObec(filteredTasks);
    }, 400);

    return () => clearTimeout(timeout);
  }, [item]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Obce Prešovského kraja</Text>

      <View style={styles.inputContainer}>
        <TextInput
          value={item}
          onChangeText={setItem}
          style={styles.input}
          placeholder="Hľadaj obec..."
          autoCorrect={false}
          autoCapitalize="none"
        />
        <Button onPress={() => setItem("")} title="X" />
      </View>
      <Text style={styles.list}>
        Nájdené: {obec.length} z {obce.length}
      </Text>
      {obec.length === 0 ? (
        <Text>Nič sme nenašli pre „{item.trim()}“.</Text>
      ) : (
        <FlatList
          data={obec}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Text>
              {item.nazov} - {item.okres}
            </Text>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    margin: 20,
    marginTop: 50,
    textDecorationLine: "underline",
    color: "#ee401d",
  },
  container: {
    flex: 1,
    margin: 2,
    backgroundColor: "#a7a7a7",
    color: "#ffffff",
  },
  inputContainer: {
    justifyContent: "space-around",
    alignItems: "center",
    flexDirection: "row",
  },

  input: {
    borderWidth: 3,
    borderRadius: 4,
    borderColor: "#1fecff",
    padding: 10,
    fontSize: 20,
    width: "80%",
  },
  list: {
    backgroundColor: "#a7a7a7",
    color: "#ff0000",
    margin: 10,
  },
});
