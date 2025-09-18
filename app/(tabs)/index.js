import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useNavigation } from "@react-navigation/native";
import { Button, StyleSheet, View } from "react-native";
import Choices from "../../scripts/choices";

export default function GameScreen(props) {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <ThemedView style={styles.titleContainer}>
          <Button title="Inventário" onPress={() => navigation.navigate("(tabs)/inventory")} />
          <ThemedText style={styles.titleText} type="title">
            Aventura por Texto!
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.stepContainer}>
          <Choices />
        </ThemedView>
      </View>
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
  },
  bottom: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
});
