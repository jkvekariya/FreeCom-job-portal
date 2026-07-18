import { createContext, useContext, useState, useEffect } from "react";
import { useToast } from "./ToastContext";

const KarmaContext = createContext();

export const useKarma = () => useContext(KarmaContext);

export const KarmaProvider = ({ children }) => {
    const [karma, setKarma] = useState(1250);
    const toast = useToast();

    useEffect(() => {
        const stored = localStorage.getItem("user_karma");
        if (stored) setKarma(parseInt(stored));
    }, []);

    const addKarma = (amount, reason) => {
        const newTotal = karma + amount;
        setKarma(newTotal);
        localStorage.setItem("user_karma", newTotal);
        if (reason) toast.success(`+${amount} Karma: ${reason}`);
    };

    const spendKarma = (amount) => {
        if (karma >= amount) {
            const newTotal = karma - amount;
            setKarma(newTotal);
            localStorage.setItem("user_karma", newTotal);
            return true;
        }
        return false;
    };

    return (
        <KarmaContext.Provider value={{ karma, addKarma, spendKarma }}>
            {children}
        </KarmaContext.Provider>
    );
};
