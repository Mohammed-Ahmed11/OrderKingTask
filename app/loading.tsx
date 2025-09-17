import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";

export default function Loading() {
    const router = useRouter();
    const fadeAnim = useRef(new Animated.Value(0)).current; // start transparent
    const scaleAnim = useRef(new Animated.Value(0.8)).current; // start smaller

    useEffect(() => {
        // Run animation
        Animated.parallel([
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }),
        ]).start();

        // Navigate to login after 3s
        const timer = setTimeout(() => {
        router.replace("/login" as const);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
        <Animated.Image
            source={require("../assets/images/logo.png")}
            style={[
            styles.logo,
            {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
            },
            ]}
            resizeMode="contain"
        />
        </View>
    );
    }

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
    logo: { width: 200, height: 200 },
});
