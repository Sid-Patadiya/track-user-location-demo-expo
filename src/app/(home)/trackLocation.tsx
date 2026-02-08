import Header from "@/components/common/header";
import IconComponent from "@/components/common/IconComponent";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { supabaseAdmin } from "@/hooks/supabase";
import { useKeepAwake } from "expo-keep-awake";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";

const REGION_DELTA = {
  latitudeDelta: 0.015,
  longitudeDelta: 0.0121,
};

const TrackLocation = () => {
  useKeepAwake(); // 👈 keeps screen active

  const { _id, name } = useLocalSearchParams();
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const mapRef = useRef<MapView>(null);

  // ✅ Poll every 5 seconds
  useEffect(() => {
    if (!_id) return;

    fetchUserLocation(); // initial fetch

    const intervalId = setInterval(() => {
      fetchUserLocation();
    }, 500);

    return () => clearInterval(intervalId);
  }, [_id]);

  const fetchUserLocation = async () => {
    if (!_id) return;

    const { data, error } = await supabaseAdmin
      .from("user_locations")
      .select("*")
      .eq("user_id", _id)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.log("Location fetch error:", error);
      return;
    }

    if (!data) {
      console.log("No location found for this user yet");
      return;
    }
    updateLocationState(data.latitude, data.longitude);
  };

  const updateLocationState = (latitude: number, longitude: number) => {
    setLocation({ latitude, longitude });

    mapRef.current?.animateToRegion(
      {
        latitude,
        longitude,
        ...REGION_DELTA,
      },
      800
    );
  };

  return (
    <ThemedView style={styles.container}>
      <Header title={name as string} />
      {location ? (
        <ThemedView style={styles.container}>
          <MapView
            ref={mapRef}
            style={StyleSheet.absoluteFillObject}
            initialRegion={{
              latitude: location.latitude,
              longitude: location.longitude,
              ...REGION_DELTA,
            }}
          >
            <Marker
              coordinate={{
                latitude: location.latitude,
                longitude: location.longitude,
              }}
              title={name as string}
            >
              <IconComponent
                type={"Fontisto"}
                name={"person"}
                size={25}
                color={Colors.light.tint}
              />
            </Marker>
          </MapView>
        </ThemedView>
      ) : (
        <ThemedView style={styles.noLocationView}>
          <ThemedText style={styles.noLocationText}>
            Unable to find employee location. Please try again later.
          </ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
};

export default TrackLocation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  noLocationView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noLocationText: {
    fontSize: 25,
    fontWeight: "500",
    color: Colors._666666,
    textAlign: "center",
  },
});
