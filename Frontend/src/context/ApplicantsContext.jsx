import { createContext, useContext, useState } from "react";

const ApplicantsContext = createContext();

export const ApplicantsProvider = ({ children }) => {
    // Initial Mock Data (Moved from Applicants.jsx)
    const [applicants, setApplicants] = useState([
        { id: 'app-1', name: "Sarah Johnson", role: "Senior Frontend Engineer", status: "Review", applied: "1d ago" },
        { id: 'app-2', name: "Michael Chen", role: "Product Designer", status: "Interview", applied: "3d ago" },
        { id: 'app-3', name: "Emily Davis", role: "Frontend Engineer", status: "Rejected", applied: "5d ago" },
        { id: 'app-4', name: "David Wilson", role: "Frontend Developer", status: "New", applied: "2h ago" },
        { id: 'app-5', name: "Jessica Lee", role: "Product Manager", status: "New", applied: "4h ago" },
        { id: 'app-6', name: "Daniel Kim", role: "Backend Engineer", status: "Review", applied: "1d ago" },
    ]);

    const updateApplicantStatus = (id, newStatus) => {
        setApplicants(prev => prev.map(app =>
            app.id === id ? { ...app, status: newStatus } : app
        ));
    };

    const getApplicantById = (id) => {
        return applicants.find(app => app.id === id);
    };

    const addApplicant = (newApplicant) => {
        setApplicants(prev => [newApplicant, ...prev]);
    };

    return (
        <ApplicantsContext.Provider value={{ applicants, setApplicants, updateApplicantStatus, getApplicantById, addApplicant }}>
            {children}
        </ApplicantsContext.Provider>
    );
};

export const useApplicants = () => useContext(ApplicantsContext);
