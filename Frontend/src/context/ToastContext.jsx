import { createContext, useContext, useState, useCallback } from "react";
import { IconCheck, IconX, IconInfoCircle } from "@tabler/icons-react";

const ToastContext = createContext();

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = "info", duration = 3000) => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);

        setTimeout(() => {
            removeToast(id);
        }, duration);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, []);

    const success = (message) => addToast(message, "success");
    const error = (message) => addToast(message, "error");
    const info = (message) => addToast(message, "info");

    return (
        <ToastContext.Provider value={{ addToast, removeToast, success, error, info }}>
            {children}

            {/* Toast Container */}
            <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`pointer-events-auto flex items-center gap-3 px-5 py-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] bg-white border border-gray-100 min-w-[300px] animate-in slide-in-from-right duration-300
              ${toast.type === "success" ? "border-l-4 border-l-green-500" : ""}
              ${toast.type === "error" ? "border-l-4 border-l-red-500" : ""}
              ${toast.type === "info" ? "border-l-4 border-l-blue-500" : ""}
            `}
                    >
                        {/* Icon */}
                        <div className={`p-1.5 rounded-full shrink-0
               ${toast.type === "success" ? "bg-green-100 text-green-600" : ""}
               ${toast.type === "error" ? "bg-red-100 text-red-600" : ""}
               ${toast.type === "info" ? "bg-blue-100 text-blue-600" : ""}
            `}>
                            {toast.type === "success" && <IconCheck size={18} stroke={3} />}
                            {toast.type === "error" && <IconX size={18} stroke={3} />}
                            {toast.type === "info" && <IconInfoCircle size={18} stroke={3} />}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            <h4 className={`text-sm font-bold leading-none mb-1
                 ${toast.type === "success" ? "text-green-800" : ""}
                 ${toast.type === "error" ? "text-red-800" : ""}
                 ${toast.type === "info" ? "text-blue-800" : ""}
               `}>
                                {toast.type === "success" ? "Success" : toast.type === "error" ? "Error" : "Info"}
                            </h4>
                            <p className="text-[13px] text-gray-600 font-medium leading-tight">{toast.message}</p>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={() => removeToast(toast.id)}
                            className="text-gray-400 hover:text-gray-600 transition -mr-1"
                        >
                            <IconX size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};
