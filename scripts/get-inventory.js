import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import itens from "../Textos/Itens.json";

export default function GetInventory() {
  const [description, setDescription] = useState("");
  const items = [];

  Object.keys(itens).forEach(key => {
    if (itens[key].inventory === true) {
      items.push(itens[key]);
    }
  });

  const getDescription = (option) => {
    setDescription(items[option].texto.join("\n"));
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.itemsColumn}>
        {items.map((h, i) => (
          <TouchableOpacity
            key={`inv-${i}`}
            style={styles.button}
            onPress={() => getDescription(i)}
          >
            <Text style={styles.text}>{h.nome}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.descriptionWrapper}>
        <ScrollView style={styles.descriptionColumn}>
          <Text style={styles.descriptionTitle}>Descrição</Text>
          {description !== "" ? (
            <Text style={styles.description}>{description}</Text>
          ) : (null)}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "black",
    padding: 10,
  },
  itemsColumn: {
    flex: 2,
    paddingRight: 10,
  },
  descriptionWrapper: {
    flex: 3,
    borderLeftWidth: 2,
    borderLeftColor: "darkgrey",
    paddingLeft: 10,
  },
  descriptionColumn: {
    flex: 1,
  },
  button: {
    padding: 12,
    marginBottom: 10,
    backgroundColor: "black",
    borderRadius: 8,
  },
  text: {
    color: "darkgreen",
    fontSize: 18,
  },
  descriptionTitle: {
    color: "darkgreen",
    fontSize: 20,
    marginBottom: 10,
  },
  description: {
    color: "darkgreen",
    fontWeight: "bold",
    fontSize: 16,
    lineHeight: 22,
  },
});
