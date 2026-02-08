import IconComponent from "@/components/common/IconComponent";
import { Colors } from "@/constants/theme";
import { supabase, supabaseAdmin } from "@/hooks/supabase";
import { router } from "expo-router";
import { useLocalSearchParams } from "expo-router/build/hooks";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const LogIn = () => {
  const { isAdmin } = useLocalSearchParams();
  const [email, setEmail] = useState(isAdmin ? "gauravjain0762@gmail.com" : "");
  const [password, setPassword] = useState(isAdmin ? "Admin@123" : "");
  const [loading, setLoading] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const signInWithEmail = async () => {
    try {
      if (!email || !password) {
        Alert.alert("Please enter email & password");
        return;
      }
      setLoading(true);

      const {
        data: { session },
        error,
      } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setLoading(false);
        Alert.alert("Login failed", error.message);
        return;
      }

      const { data: profile } = await supabaseAdmin
        .from("profiles")
        .select("role")
        .eq("id", session?.user?.id)
        .single();

      if (profile?.role === "admin") {
        router.replace("/(home)");
        // Alert.alert("Login successful");
        setLoading(false);
      } else {
        router.replace("/(userHome)");
        // Alert.alert("Login successful");
        setLoading(false);
      }
    } catch (e: any) {
      setLoading(false);
      Alert.alert("Login failed", e.message);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      {/* {" "} */}
      <IconComponent
        name="arrow-left"
        type="FontAwesome6"
        size={25}
        color={Colors.black}
        style={styles.back}
        onPress={() => router.back()}
      />
      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Login to continue</Text>

        <View style={styles.inputBox}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={Colors._999999}
            keyboardType="email-address"
            autoCapitalize="none"
            onChangeText={setEmail}
            value={email}
          />
        </View>

        <View style={styles.inputBox}>
          <Text style={styles.label}>Password</Text>
          <View>
            <TextInput
              style={styles.input}
              placeholder="Enter password"
              placeholderTextColor={Colors._999999}
              secureTextEntry={secureTextEntry}
              onChangeText={setPassword}
              value={password}
            />
            <IconComponent
              name={secureTextEntry ? "eye-off-outline" : "eye-outline"}
              type={"Ionicons"}
              onPress={() => setSecureTextEntry(!secureTextEntry)}
              style={styles.eyeIcon}
            />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={signInWithEmail}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" />
          ) : (
            <Text style={styles.buttonText}>Sign In</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LogIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors._F7F7F7,
    justifyContent: "center",
    padding: 20,
  },
  back: {
    position: "absolute",
    top: 10,
    left: 20,
  },
  card: {
    backgroundColor: Colors._ffffff,
    padding: 24,
    borderRadius: 16,
    shadowColor: Colors._000000,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 14,
    color: Colors._666666,
    marginBottom: 24,
  },
  inputBox: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: Colors._333333,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: Colors._dddddd,
    backgroundColor: Colors._fafafa,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 15,
    color: Colors.black,
  },
  button: {
    backgroundColor: Colors._2D75F5,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  eyeIcon: {
    position: "absolute",
    right: 12,
    top: 10,
  },
});
