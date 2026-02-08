import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, processLock } from "@supabase/supabase-js";
import { AppState, Platform } from "react-native";

const supabaseUrl = "https://kwsillppvsbbysrhnkcu.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt3c2lsbHBwdnNiYnlzcmhua2N1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU4NzQzOTYsImV4cCI6MjA4MTQ1MDM5Nn0.B879RJMi5MMa_XBce_GP-tIVU8CSv-nAPRlAvAD5TWU";
const supabseRoleKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt3c2lsbHBwdnNiYnlzcmhua2N1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NTg3NDM5NiwiZXhwIjoyMDgxNDUwMzk2fQ.2I87y0fMt22Is4-WQZzz6LzNS-w-A8VWjNBYX_DmbFk";
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    ...(Platform.OS !== "web" ? { storage: AsyncStorage } : {}),
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    lock: processLock,
  },
});

// Tells Supabase Auth to continuously refresh the session automatically
// if the app is in the foreground. When this is added, you will continue
// to receive `onAuthStateChange` events with the `TOKEN_REFRESHED` or
// `SIGNED_OUT` event if the user's session is terminated. This should
// only be registered once.
if (Platform.OS !== "web") {
  AppState.addEventListener("change", (state) => {
    if (state === "active") {
      supabase.auth.startAutoRefresh();
    } else {
      supabase.auth.stopAutoRefresh();
    }
  });
}

export const supabaseAdmin = createClient(
  supabaseUrl,
  supabseRoleKey! // 🔒 keep secret
);
