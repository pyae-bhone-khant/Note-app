'use client';

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { createContext, useEffect, useState, useContext } from "react";
import axios from "axios";

const queryClient = new QueryClient();
const AppContext = createContext<any | null>(null); 

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [auth , setAuth] = useState<any | null>(null);
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            axios.get("http://localhost:5001/api/verify" , {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }).then((res) => {
                if (res.status === 200) {
                    const user = res.data;
                    setAuth(user);
                    console.log("User:", user);
                }
            });
        } else {
            router.push("/auth/login");
        }
    }, [])
    return (
        <AppContext.Provider value={{ auth, setAuth }}>
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </AppContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
