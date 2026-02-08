import IconComponent from "@/components/common/IconComponent";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

const OnBoard = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.card}>
        <ThemedText style={styles.title}>Login an account</ThemedText>
        <ThemedView style={styles.row}>
          <TouchableOpacity
            onPress={() => {
              router.push({
                pathname: "/(auth)/login",
                params: {
                  isAdmin: "true" as string,
                },
              });
            }}
            style={styles.detailView}
          >
            <IconComponent name="user" type="Entypo" size={25} />
            <ThemedText style={styles.heading}>
              Login as{"\n"}
              <ThemedText style={styles.heading2}>Admin</ThemedText>
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              router.push({
                pathname: "/(auth)/login",
                params: {
                  isAdmin: undefined,
                },
              });
            }}
            style={styles.detailView}
          >
            <IconComponent name="users" type="Entypo" size={25} />
            <ThemedText style={styles.heading}>
              Login as{"\n"}
              <ThemedText style={styles.heading2}>Employee</ThemedText>
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
};

export default OnBoard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors._F7F7F7,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: Colors._ffffff,
    padding: 24,
    borderRadius: 16,
    shadowColor: Colors._000000,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    gap: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
  },
  detailView: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    marginHorizontal: 10,
    backgroundColor: Colors._ffffff,
    padding: 5,
    borderRadius: 5,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    borderColor: Colors._dddddd,
    paddingVertical: 20,
    gap: 20,
  },
  heading: {
    fontWeight: "500",
    fontSize: 16,
    color: Colors._333333,
    textAlign: "center",
  },
  heading2: {
    fontWeight: "600",
    fontSize: 16,
    color: Colors._000000,
    textAlign: "center",
  },
});
