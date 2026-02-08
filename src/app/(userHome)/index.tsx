import Header from "@/components/common/header";
import IconComponent from "@/components/common/IconComponent";
import Loader from "@/components/common/Loader";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { updateUserLocation } from "@/constants/commonfunction";
import { Colors } from "@/constants/theme";
import { supabase, supabaseAdmin } from "@/hooks/supabase";
import { useKeepAwake } from "expo-keep-awake";
import * as Location from "expo-location";
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Switch, TouchableOpacity, View } from "react-native";
import MapView from "react-native-maps";

const REGION_DELTA = {
  latitudeDelta: 0.015,
  longitudeDelta: 0.0121,
};

const Index = () => {
  useKeepAwake(); // 👈 keeps screen active

  const [user, setUser] = useState<any | null>(null);
  const [isLoading, setLoading] = useState(false);

  const [isSharingLocation, setIsSharingLocation] = useState<boolean>(true);

  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const mapRef = useRef<MapView>(null);
  const locationSubscription = useRef<Location.LocationSubscription | null>(
    null
  );
  const lastDbUpdate = useRef<number>(0);

  const toggleLocationSharing = () => {
    setIsSharingLocation((prev) => !prev);
  };

  /* ------------------ LOAD USER ------------------ */
  useEffect(() => {
    const loadUser = async () => {
      setLoading(true);
      const { data } = await supabase.auth.getUser();
      console.log("data", data);

      if (!data.user) return;

      const { data: profile } = await supabaseAdmin
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();

      setUser(profile);
    };

    loadUser();
  }, []);

  /* ------------------ LOCATION PERMISSION + INITIAL FETCH ------------------ */
  useEffect(() => {
    const initLocation = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        console.log("Location permission denied");
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      await updateLocationState(
        location.coords.latitude,
        location.coords.longitude
      );
    };

    initLocation();
  }, []);

  /* ------------------ START LIVE TRACKING (AFTER USER LOADS) ------------------ */
  useEffect(() => {
    if (!user?.id) return;

    const startTracking = async () => {
      locationSubscription.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          distanceInterval: 5,
          timeInterval: 500,
        },
        async ({ coords }) => {
          updateLocationState(coords.latitude, coords.longitude);
          if (!isSharingLocation) return;

          const now = Date.now();
          if (now - lastDbUpdate.current > 500) {
            lastDbUpdate.current = now;
            await updateUserLocation(
              user.id,
              coords.latitude,
              coords.longitude
            );
          }
        }
      );
    };

    startTracking();

    return () => {
      locationSubscription.current?.remove();
    };
  }, [user?.id]);

  /* ------------------ HELPERS ------------------ */
  const updateLocationState = async (latitude: number, longitude: number) => {
    await setCurrentLocation({ latitude, longitude });

    mapRef.current?.animateToRegion(
      {
        latitude,
        longitude,
        ...REGION_DELTA,
      },
      800
    );
    setLoading(false);
  };

  const moveToCurrentLocation = async () => {
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    updateLocationState(location.coords.latitude, location.coords.longitude);

    if (isSharingLocation && user?.id) {
      await updateUserLocation(
        user.id,
        location.coords.latitude,
        location.coords.longitude
      );
    }
  };

  /* ------------------ UI ------------------ */
  return (
    <ThemedView style={styles.container}>
      <Header title={"Hi " + (user?.name ?? "User")} logoutShow />

      <View style={styles.container}>
        {!isLoading && (
          <MapView
            ref={mapRef}
            style={styles.map}
            loadingEnabled={true}
            showsUserLocation
            showsMyLocationButton={false}
            initialRegion={{
              latitude: currentLocation?.latitude || 37.78825,
              longitude: currentLocation?.longitude || -122.4324,
              ...REGION_DELTA,
            }}
          />
        )}

        <TouchableOpacity
          onPress={moveToCurrentLocation}
          style={styles.currentLocation}
        >
          <IconComponent
            name="my-location"
            type="MaterialIcons"
            color={Colors._2D75F5}
            size={25}
          />
        </TouchableOpacity>

        <View style={[styles.shareToggle]}>
          <ThemedText style={styles.toggleText}>
            {"Share Your Location"}
          </ThemedText>
          <Switch value={isSharingLocation} onChange={toggleLocationSharing} />
        </View>

        {isLoading && <Loader />}
      </View>
    </ThemedView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  map: {
    ...StyleSheet.absoluteFillObject,
  },
  currentLocation: {
    position: "absolute",
    right: 20,
    bottom: 50,
    backgroundColor: Colors.white,
    padding: 10,
    borderRadius: 50,
    elevation: 3,
    shadowColor: Colors.black,
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  shareToggle: {
    position: "absolute",
    right: 10,
    top: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.white,
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    elevation: 3,
    shadowColor: Colors.black,
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  toggleText: {
    color: Colors.black,
    fontWeight: "600",
  },
});
