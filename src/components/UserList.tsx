/* eslint-disable react/display-name */
import { openCall } from "@/constants/commonfunction";
import { Colors } from "@/constants/theme";
import { supabaseAdmin } from "@/hooks/supabase";
import { router } from "expo-router";
import React, { memo } from "react";
import { Alert, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import IconComponent from "./common/IconComponent";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

const UserList = ({
  posts,
  onDeleted = () => {},
}: {
  posts: any;
  onDeleted?: () => void;
}) => {
  const [isSelected, setIsSelected] = React.useState<string | null>(null);

  const onPressDelete = async () => {
    if (!isSelected) return;

    try {
      // 1️⃣ Delete auth user first
      const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(
        isSelected as string
      );

      if (authError) {
        console.log("Auth delete error:", authError);
        Alert.alert("Error", "Failed to delete auth user");
        return;
      }

      // 2️⃣ Delete profile
      const { error: profileError } = await supabaseAdmin
        .from("profiles")
        .delete()
        .eq("id", isSelected);

      if (profileError) {
        console.log("Profile delete error:", profileError);
        Alert.alert("Error", "Failed to delete profile");
        return;
      }

      Alert.alert("Success", "User deleted successfully");
      setIsSelected(null);
      onDeleted();
    } catch (err) {
      console.log("Unexpected error:", err);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ gap: 10, marginHorizontal: 10, paddingTop: 10 }}
      renderItem={({ item }) => (
        <RenderRow
          item={item}
          isSelected={isSelected}
          onPress={(i: any) => {
            if (isSelected === i) {
              setIsSelected(null);
            } else {
              setIsSelected(i);
            }
          }}
          onPressDelete={onPressDelete}
        />
      )}
    />
  );
};

// Separate component for each row
const RenderRow = memo(
  ({
    item,
    onPress,
    isSelected,
    onPressDelete = () => {},
  }: {
    item: any;
    onPress: (v: any) => void;
    isSelected?: any;
    onPressDelete?: () => void;
  }) => {
    return (
      <TouchableOpacity
        onPress={() => onPress(item?.id)}
        style={[
          styles.imageContainer,
          isSelected === item.id && styles.selected,
        ]}
      >
        <ThemedView style={styles.row}>
          <ThemedText style={styles.heading}>Name: </ThemedText>
          <ThemedText style={styles.title}>{item.name}</ThemedText>
        </ThemedView>

        <ThemedView style={styles.row}>
          <ThemedText style={styles.heading}>Email: </ThemedText>
          <ThemedText style={styles.title}>{item.email}</ThemedText>
        </ThemedView>

        <ThemedView style={styles.row}>
          <ThemedText style={styles.heading}>Mobile: </ThemedText>
          <TouchableOpacity onPress={() => openCall(item.mobile)}>
            <ThemedText style={styles.title}>{item.mobile}</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {isSelected === item.id ? (
          <TouchableOpacity onPress={onPressDelete} style={styles.deleteView}>
            <IconComponent type="MaterialIcons" name="delete" size={25} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/(home)/trackLocation",
                params: {
                  _id: item?.id,
                  name: item?.name,
                },
              })
            }
            style={styles.trackView}
          >
            <ThemedText style={styles.trackText}>Track Location</ThemedText>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  }
);

export default memo(UserList);

const styles = StyleSheet.create({
  imageContainer: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    padding: 10,
    gap: 10,
  },
  selected: {
    borderWidth: 1,
    borderColor: Colors._2D75F5,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
    resizeMode: "cover",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    color: Colors._000000,
    fontSize: 14,
    fontWeight: "500",
  },
  heading: {
    color: Colors._666666,
    fontSize: 14,
    fontWeight: "600",
    width: 60,
  },
  trackView: {
    position: "absolute",
    right: 10,
    top: 5,
    backgroundColor: Colors._ffffff,
    padding: 5,
    borderRadius: 5,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    borderWidth: 1,
    borderColor: Colors._dddddd,
  },
  trackText: {
    color: Colors._000000,
    fontSize: 12,
    fontWeight: "500",
  },
  deleteView: {
    position: "absolute",
    right: 10,
    top: 5,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    backgroundColor: Colors._ffffff,
    padding: 5,
    borderRadius: 5,
  },
});
