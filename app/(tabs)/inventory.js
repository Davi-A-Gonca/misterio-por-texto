import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { Button, StyleSheet, View } from "react-native";
import GetInventory from "../../scripts/get-inventory";

export default function InventoryScreen() {
  const navigation = useNavigation();
  const [inventory, setInventory] = useState([]);

  return (
    <View style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <Button title="Game" onPress={() => navigation.navigate("(tabs)/index")}/>
        <ThemedText style={styles.titleText} type="title">
          Inventário
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <GetInventory />
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    padding: 16,
  },
  titleContainer: {
    flexDirection: "row",
    backgroundColor: "black",
    alignItems: "center",
    marginBottom: 16,
  },
  titleText: {
    flex: 1,
    textAlign: "center",
    color: "darkgreen",
  },
  stepContainer: {
    flex: 1,
    backgroundColor: "black",
  },
});
