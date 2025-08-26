import React, { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (loggedUser) => {
        setUser(loggedUser);
        localStorage.setItem("user", JSON.stringify(loggedUser));
        return { success: true, role: loggedUser.role };
    };

    const register = async (newUser) => {
        try {
            const res = await api.post("/users", newUser);
            return { success: true, data: res.data };
        } catch (error) {
            return { success: false, message: "Lỗi server" };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
