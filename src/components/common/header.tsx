import { logout } from "@/constants/commonfunction";
import { Colors } from "@/constants/theme";
import { router } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";
import IconComponent from "./IconComponent";

const Header = ({
  title,
  logoutShow = false,
}: {
  title?: string;
  logoutShow?: boolean;
}) => {
  return (
    <ThemedView style={styles.header}>
      {!logoutShow && (
        <IconComponent
          name="arrow-left"
          type="FontAwesome6"
          size={25}
          color={Colors.black}
          style={styles.back}
          onPress={() => router.back()}
        />
      )}
      {title && <ThemedText style={styles.title}>{title}</ThemedText>}
      {logoutShow && (
        <IconComponent
          name="logout"
          type="MaterialIcons"
          size={25}
          color={Colors.black}
          style={styles.logOut}
          onPress={logout}
        />
      )}
    </ThemedView>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.white,
    padding: 20,
    justifyContent: "center",
    shadowOffset: { width: 0, height: 2 },
    shadowColor: Colors.black,
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 5,
    borderBottomWidth: 1,
    borderBottomColor: Colors._dddddd,
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    alignSelf: "center",
  },
  back: {
    position: "absolute",
    left: 20,
    top: 18,
  },
  logOut: {
    position: "absolute",
    right: 20,
    top: 18,
  },
});
