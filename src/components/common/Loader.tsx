import { Colors } from "@/constants/theme";
import React from "react";
import { ActivityIndicator, Dimensions, StyleSheet, View } from "react-native";
const { height, width } = Dimensions.get("window");

export const SCREEN_HEIGHT = height;

export const SCREEN_WIDTH = width;
const Loader = () => {
  return (
    <View style={styles.modalContainer}>
      <View style={styles.indicator}>
        <ActivityIndicator size={"large"} color={Colors.black} />
      </View>
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  modalContainer: {
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.1)",
    position: "absolute",
    zIndex: 1000,
  },
  indicator: {
    width: 100,
    height: 100,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
});
