import { supabase, supabaseAdmin } from "@/hooks/supabase";
import { router } from "expo-router";
import { Alert, Linking } from "react-native";

export const logout = async () => {
  supabase.auth.signOut();
  router.dismissTo("/(auth)/onBoard");
};

export const openCall = async (number: string) => {
  if (!number) {
    Alert.alert("Error", "Phone number is missing");
    return;
  }

  // Remove spaces, dashes, brackets etc.
  const cleanedNumber = number.replace(/[^\d+]/g, "");

  const url = `tel:${cleanedNumber}`;

  try {
    const supported = await Linking.canOpenURL(url);

    if (!supported) {
      Alert.alert("Error", "Phone call not supported on this device");
      return;
    }

    await Linking.openURL(url);
  } catch (error: any) {
    console.error("Call error:", error);
    Alert.alert("Error", "Failed to make a call");
  }
};

export const updateUserLocation = async (
  userId: string,
  latitude: number | any,
  longitude: number | any
) => {
  try {
    const { error } = await supabaseAdmin.from("user_locations").upsert(
      {
        id: userId,
        user_id: userId,
        latitude,
        longitude,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );

    if (error) {
      console.log("Location update error:", error.message);
    }
  } catch (err) {
    console.log("Unexpected error:", err);
  }
};
