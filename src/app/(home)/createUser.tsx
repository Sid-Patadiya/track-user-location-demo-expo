import Header from "@/components/common/header";
import IconComponent from "@/components/common/IconComponent";
import { Colors } from "@/constants/theme";
import { supabaseAdmin } from "@/hooks/supabase";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const CreateUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const onCreate = async () => {
    try {
      if (!name || !email || !password || !mobile) {
        Alert.alert("Validation Error", "All fields are required");
        return;
      }

      if (password.length < 8) {
        Alert.alert("Password Error", "Password must be at least 8 characters");
        return;
      }
      setLoading(true);

      const { data: authData, error } =
        await supabaseAdmin.auth.admin.createUser({
          email,
          password,
          email_confirm: true,
        });

      if (error) {
        Alert.alert("Auth Error", error.message);
        setLoading(false);
        return;
      }

      if (!authData.user?.id) {
        Alert.alert("Error", "User creation failed: missing user ID");
        setLoading(false);
        return;
      }
      const { error: profileError } = await supabaseAdmin
        .from("profiles")
        .insert({
          id: authData.user.id,
          email,
          name,
          mobile,
          role: "user",
        });

      if (profileError) {
        // Optional: delete the auth user if profile creation fails
        await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
        Alert.alert("Profile Error", profileError.message);
        setLoading(false);
        return;
      }

      Alert.alert("Success", "Employee created successfully");
      setLoading(false);
      router.back();
    } catch (error: any) {
      console.error("Create User Error:", error);
      Alert.alert(
        "Unexpected Error",
        error?.message || "Something went wrong while creating the user"
      );
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Create Employee" />

      <ScrollView contentContainerStyle={styles.scroll}>
        <TextInput
          placeholder="Full Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          placeholder="Mobile Number"
          style={styles.input}
          value={mobile}
          onChangeText={setMobile}
          keyboardType="phone-pad"
          maxLength={10}
        />

        <View>
          <TextInput
            placeholder="Password"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={secureTextEntry}
          />
          <IconComponent
            name={secureTextEntry ? "eye-off-outline" : "eye-outline"}
            type={"Ionicons"}
            onPress={() => setSecureTextEntry(!secureTextEntry)}
            style={styles.eyeIcon}
          />
        </View>
      </ScrollView>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 70 : 0}
      >
        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={onCreate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" />
          ) : (
            <Text style={styles.buttonText}>Create</Text>
          )}
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
};

export default CreateUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scroll: {
    flexGrow: 1,
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: Colors._dddddd,
    backgroundColor: Colors._fafafa,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 15,
  },
  button: {
    backgroundColor: Colors._2D75F5,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginHorizontal: 20,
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
