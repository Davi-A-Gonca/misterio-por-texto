import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import itens from "../Textos/Itens.json";
import textos from "../Textos/Textos.json";

export default function Choices() {
  const [path, setPath] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("saveData");

      if (saved) {
        const parsed = JSON.parse(saved);
        const startID = parsed.save?.save || "inicio";
        setPath([startID]);
      } else {
        const defaultSave = { save: { save: "inicio" } };
        localStorage.setItem("saveData", JSON.stringify(defaultSave));
        setPath(["inicio"]);
      }
    } catch (err) {
      console.error("Erro ao ler do localStorage:", err);
      setPath(["inicio"]); // fallback
    }
  }, []);

  if (path.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Carregando...</Text>
      </View>
    );
  }

  const currentID = path[path.length - 1];
  const currentNode = textos[currentID];

  const handleChoice = (option) => {
    if (currentNode.acoes && currentNode.acoes[option]) {
      Alert.alert(
        "Ação",
        Array.isArray(currentNode.acoes[option])
          ? currentNode.acoes[option].join("\n")
          : currentNode.acoes[option],
        [{ text: "OK" }]
      );
      return;
    }

    const proximoID = currentNode.proximos[option];

    if (option.startsWith("item_")) {
      const itemID = option;
      const itemNode = itens[itemID];

      if (itemNode && itemNode.texto) {
        const textoItem = Array.isArray(itemNode.texto)
          ? itemNode.texto.join("\n")
          : itemNode.texto;

        // Substituto para window.confirm na web com React Native
        Alert.alert(
          "Item",
          textoItem,
          [
            {
              text: "Aceitar",
              onPress: () => {
                itemNode.inventory = true;
              },
            },
            {
              text: "Recusar",
              style: "cancel",
            },
          ],
          { cancelable: true }
        );
      }

      return;
    }

    if (!proximoID || !textos[proximoID]) {
      console.warn("Nenhum próximo encontrado para:", option);
      return;
    }

    if (option.startsWith("ir_")) {
      const index = path.indexOf(proximoID);
      if (index !== -1) {
        setPath(path.slice(0, index + 1));
      } else {
        setPath([...path, proximoID]);
      }
      setHistory([textos[proximoID].texto]);
    } else {
      setPath([...path, proximoID]);
      setHistory([...history, textos[proximoID].texto]);
    }

    // Atualizar o "saveData" no localStorage
    localStorage.setItem("saveData", JSON.stringify({ save: { save: proximoID } }));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {history.map((h, i) => (
        <Text key={`hist-${i}`} style={styles.text}>
          {Array.isArray(h) ? h.join("\n") : h}
        </Text>
      ))}

      <View style={styles.buttonContainer}>
        {currentNode?.opcoes &&
          Object.entries(currentNode.opcoes).map(([key, label]) => (
            <TouchableOpacity key={key} onPress={() => handleChoice(key)} style={styles.button}>
              <Text style={styles.buttonText}>&gt; {label}</Text>
            </TouchableOpacity>
          ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: "100%",
    backgroundColor: "black",
    padding: 20,
  },
  text: {
    color: "darkgreen",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  buttonContainer: {
    marginTop: 20,
  },
  button: {
    backgroundColor: "none",
    padding: 12,
    marginVertical: 8,
    borderRadius: 6,
  },
  buttonText: {
    color: "darkgreen",
    fontSize: 16,
  },
});
