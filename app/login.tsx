import { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import { router } from "expo-router";
import { AuthContext } from "../src/context/AuthContext";

export default function Login() {
    const { signIn } = useContext(AuthContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const submit = async () => {
        setError("");
        try {
            await signIn(email, password);
            router.replace("/qr" as any); // after login go to QR screen
        } catch (e: any) {
            setError(e.response?.data?.message || e.message);
        }
    };

    return (
        <View style={styles.container}>
            <Image
                source={require("../assets/images/logo.png")} // replace with your logo path
                style={styles.logo}
                resizeMode="contain"
            />
            <Text style={styles.title}>Login</Text>
            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Text style={styles.subTitle}>Email</Text>
            <TextInput
                placeholder="Email"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
            />

            <Text style={styles.subTitle}>Password</Text>
            <TextInput
                placeholder="Password"
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={submit}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <View style={{ height: 10 }} />
                <TouchableOpacity style={styles.button} onPress={() => router.push("/register" as any)}>
                    <Text style={styles.buttonText}>Register</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.button} onPress={() => router.push("/forgot" as any)}>
                    <Text style={styles.buttonText}>Forgot Password</Text>
                </TouchableOpacity>
            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#eee"
    },
    logo: {
        width: 220,
        height: 120,
        marginBottom: 20,
        alignSelf: "center"
    },
    title: {
        fontSize: 36,
        fontFamily: "Helvetica-Bold",
        color: "#cfb168",
        marginBottom: 20,
        textAlign: "center"
    },
    subTitle: {
        fontSize: 18,
        marginBottom: 10
    },
    input: {
        borderWidth: 2,
        borderColor: "#cfb168",
        marginBottom: 10,
        padding: 10,
        borderRadius: 6
    },
    error: {
        color: "red",
        marginBottom: 10
    },
    button: {
        backgroundColor: "#cfb168",
        paddingVertical: 12,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        marginTop: 10,
        width: "100%",
        marginBottom: 10,
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold"
    }
});
