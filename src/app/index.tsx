import Splash from "@/components/splash";
import { supabase, supabaseAdmin } from "@/hooks/supabase";
import { Session } from "@supabase/supabase-js";
import { useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";
import { LogBox } from "react-native";

LogBox.ignoreAllLogs();

export default function Index() {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
      }
    );

    return () => authListener.subscription?.unsubscribe();
  }, []);

  useEffect(() => {
    const checkAndRedirect = async () => {
      if (isLoading) return;

      const inAuthGroup = segments[0] === "(auth)";

      if (session && !inAuthGroup) {
        const { data: profile } = await supabaseAdmin
          .from("profiles")
          .select("role")
          .eq("id", session?.user?.id)
          .single();

        if (profile?.role === "admin") {
          router.replace("/(home)");
        } else {
          router.replace("/(userHome)");
        }
      }

      if (!session) {
        router.dismissTo("/(auth)/onBoard");
      }
    };

    checkAndRedirect();
  }, [session, isLoading, segments, router]);

  if (isLoading) return <Splash />;

  return <Splash />;
}
