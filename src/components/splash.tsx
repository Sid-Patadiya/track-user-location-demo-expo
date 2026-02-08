import { Colors } from "@/constants/theme";
import React from "react";
import { Image, StyleSheet } from "react-native";
import { ThemedView } from "./themed-view";

const Splash = () => {
  return (
    <ThemedView style={styles.container}>
      <Image
        source={require("../assets/images/pin.png")}
        style={styles.image}
        resizeMode="contain"
      />
    </ThemedView>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 200,
    height: 200,
  },
});
