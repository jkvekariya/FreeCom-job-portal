import { createContext, useContext, useState, useEffect } from "react";

const PremiumContext = createContext();

export const usePremium = () => {
    return useContext(PremiumContext);
};

export const PremiumProvider = ({ children }) => {
    const [isPremium, setIsPremium] = useState(false);
    const [userRole, setUserRole] = useState("user"); // 'user' or 'company'

    // Load state from localStorage on mount
    useEffect(() => {
        // Derive role: explicitly set 'userRole' takes precedence (for dev toggle),
        // then role from 'user' object, then default to 'user'.
        const storedRole = localStorage.getItem("userRole");
        const storedUser = localStorage.getItem("user");

        if (storedRole) {
            setUserRole(storedRole);
        } else if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                setUserRole(user.role || "user");
            } catch (e) {
                setUserRole("user");
            }
        } else {
            setUserRole("user");
        }
    }, []);

    const upgradeToPremium = () => {
        setIsPremium(true);
        localStorage.setItem("isPremium", "true");
    };

    const cancelPremium = () => {
        setIsPremium(false);
        localStorage.setItem("isPremium", "false");
    };

    const changeUserRole = (role) => {
        setUserRole(role);
        localStorage.setItem("userRole", role);
    };

    return (
        <PremiumContext.Provider value={{ isPremium, userRole, upgradeToPremium, cancelPremium, changeUserRole }}>
            {children}
        </PremiumContext.Provider>
    );
};
