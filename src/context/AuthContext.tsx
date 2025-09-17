import React, { createContext, useState, useEffect, ReactNode } from "react";
import * as SecureStore from "expo-secure-store";
import jwtDecode from "jwt-decode";
import api from "../api/api";

type User = {
    id: string;
    email: string;
    };

    type AuthContextType = {
    user: User | null;
    ready: boolean;
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
    };

    export const AuthContext = createContext<AuthContextType>({
    user: null,
    ready: false,
    signIn: async () => {},
    signUp: async () => {},
    signOut: async () => {},
    });

    type Props = {
    children: ReactNode;
    };

    export const AuthProvider = ({ children }: Props) => {
    const [user, setUser] = useState<User | null>(null);
    const [ready, setReady] = useState(false);
    let logoutTimer: NodeJS.Timeout;

    const scheduleLogout = (token: string) => {
        try {
        const decoded: any = jwtDecode(token);
        const exp = decoded.exp * 1000;
        const timeout = exp - Date.now();
        if (timeout <= 0) {
            signOut();
            return;
        }
        logoutTimer = setTimeout(signOut, timeout);
        } catch (e) {
        console.log("Failed to decode JWT:", e);
        }
    };

    const signIn = async (email: string, password: string) => {
        const res = await api.post("/auth/login", { email, password });
        const { token } = res.data;
        await SecureStore.setItemAsync("token", token);
        scheduleLogout(token);
        const me = await api.get("/auth/me");
        setUser(me.data);
    };

    const signUp = async (email: string, password: string) => {
        await api.post("/auth/register", { email, password });
        return signIn(email, password);
    };

    const signOut = async () => {
        await SecureStore.deleteItemAsync("token");
        if (logoutTimer) clearTimeout(logoutTimer);
        setUser(null);
    };

    // check token on app load
    useEffect(() => {
        (async () => {
        const token = await SecureStore.getItemAsync("token");
        if (token) {
            try {
            scheduleLogout(token);
            const me = await api.get("/auth/me");
            setUser(me.data);
            } catch {
            await SecureStore.deleteItemAsync("token");
            setUser(null);
            }
        }
        setReady(true);
        })();
    }, []);

    return (
        <AuthContext.Provider value={{ user, ready, signIn, signUp, signOut }}>
        {children}
        </AuthContext.Provider>
    );
};
