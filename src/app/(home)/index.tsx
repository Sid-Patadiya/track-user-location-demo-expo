import Header from "@/components/common/header";
import IconComponent from "@/components/common/IconComponent";
import { ThemedView } from "@/components/themed-view";
import UserList from "@/components/UserList";
import { Colors } from "@/constants/theme";
import { supabase, supabaseAdmin } from "@/hooks/supabase";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen() {
  const [posts, setPosts] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadProfiles();
    }, [])
  );

  async function loadProfiles() {
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        console.log("User not logged in");
        return;
      }

      const { data, error } = await supabaseAdmin
        .from("profiles")
        .select("*")
        .filter("role", "neq", "admin")
        .order("created_at", { ascending: false });

      if (error) {
        console.log("Profiles fetch error:", error.message);
      } else {
        setPosts(data);
      }
    } catch (e: any) {
      console.log("Fetch error:", e.message);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <Header title={"Employee List"} logoutShow />

      <ThemedView style={styles.container}>
        <UserList posts={posts} onDeleted={loadProfiles} />
      </ThemedView>

      <TouchableOpacity
        style={styles.plush}
        onPress={() => router.push("/(home)/createUser")}
      >
        <IconComponent
          name="plus"
          type="Entypo"
          size={24}
          color={Colors.black}
        />
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  plush: {
    position: "absolute",
    right: 20,
    bottom: 50,
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
    padding: 10,
    borderRadius: 50,
  },
  logOut: {
    position: "absolute",
    right: 20,
    top: 18,
  },
});
