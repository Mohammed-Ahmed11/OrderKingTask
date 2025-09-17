import { useState, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import QRCode from "react-native-qrcode-svg";
import api from "../src/api/api";
import { AuthContext } from "../src/context/AuthContext";
import { router } from "expo-router";

export default function QRScreen() {
  const { signOut, user } = useContext(AuthContext);
  const [uuid, setUuid] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchUuid = async () => {
    try {
      setLoading(true);
      const res = await api.get("/qr/current");
      setUuid(res.data.uuid);
    } catch (e) {
      console.warn("Failed to fetch QR", e);
      setUuid("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUuid();
    const id = setInterval(fetchUuid, 60000); // refresh every 60 sec
    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/logo.png")} // replace with your logo path
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>QR Code</Text>

      {loading ? (
        <Text style={styles.info}>Loading...</Text>
      ) : uuid ? (
        <View style={styles.qrContainer}>
          <QRCode value={uuid} size={220} />
          <Text style={styles.uuidText}>{uuid}</Text>
        </View>
      ) : (
        <Text style={styles.info}>No QR available</Text>
      )}

      <Text style={styles.userText}>Signed in as: {user?.email}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={async () => {
          await signOut();
          router.replace("/login" as any);
        }}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#eee",
    alignItems: "center"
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
  qrContainer: {
    alignItems: "center",
    marginVertical: 20
  },
  uuidText: {
    marginTop: 10,
    fontSize: 16,
    color: "#333",
    textAlign: "center"
  },
  userText: {
    fontSize: 16,
    marginBottom: 20,
    color: "#333",
    textAlign: "center"
  },
  info: {
    fontSize: 16,
    color: "#333",
    marginBottom: 20
  },
  button: {
    backgroundColor: "#cfb168",
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginTop: 10
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold"
  }
});
