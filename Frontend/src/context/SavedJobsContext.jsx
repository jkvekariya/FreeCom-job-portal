import { createContext, useContext, useState, useEffect } from "react";
import { useToast } from "./ToastContext";

const SavedJobsContext = createContext();

export const useSavedJobs = () => {
    return useContext(SavedJobsContext);
};

const API_BASE = "http://localhost:4000";

export const SavedJobsProvider = ({ children }) => {
    const [savedJobs, setSavedJobs] = useState([]);
    const [savedJobIds, setSavedJobIds] = useState(new Set());
    const [loading, setLoading] = useState(false);
    const toast = useToast();

    const getUser = () => {
        try {
            const stored = localStorage.getItem("user");
            return stored ? JSON.parse(stored) : null;
        } catch {
            return null;
        }
    };

    // Fetch saved jobs from API on mount (and whenever user changes)
    const fetchSavedJobs = async () => {
        const user = getUser();
        if (!user?.id) return; // Not logged in as a user — skip

        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/saved-jobs?userId=${user.id}`);
            if (res.ok) {
                const data = await res.json();
                setSavedJobs(data);
                setSavedJobIds(new Set(data.map(j => j.id)));
            }
        } catch (err) {
            console.error("Failed to fetch saved jobs:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSavedJobs();
    }, []);

    const toggleSaveJob = async (job) => {
        const user = getUser();
        if (!user?.id) {
            toast.error("Please log in to save jobs.");
            return;
        }

        const jobId = job.id;
        const alreadySaved = savedJobIds.has(jobId);

        if (alreadySaved) {
            // Optimistic update
            setSavedJobIds(prev => { const s = new Set(prev); s.delete(jobId); return s; });
            setSavedJobs(prev => prev.filter(j => j.id !== jobId));

            try {
                const res = await fetch(`${API_BASE}/api/saved-jobs/${jobId}?userId=${user.id}`, {
                    method: "DELETE"
                });
                if (!res.ok) throw new Error("Failed");
                toast.success("Job removed from saved jobs");
            } catch {
                // Rollback on failure
                setSavedJobIds(prev => new Set([...prev, jobId]));
                setSavedJobs(prev => [job, ...prev]);
                toast.error("Failed to unsave job. Please try again.");
            }
        } else {
            // Optimistic update
            setSavedJobIds(prev => new Set([...prev, jobId]));
            setSavedJobs(prev => [job, ...prev]);

            try {
                const res = await fetch(`${API_BASE}/api/saved-jobs`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ userId: user.id, jobId })
                });
                if (!res.ok) throw new Error("Failed");
                toast.success("Job saved to saved jobs");
                // Refresh to get full job data (with company info etc.)
                await fetchSavedJobs();
            } catch {
                // Rollback on failure
                setSavedJobIds(prev => { const s = new Set(prev); s.delete(jobId); return s; });
                setSavedJobs(prev => prev.filter(j => j.id !== jobId));
                toast.error("Failed to save job. Please try again.");
            }
        }
    };

    const isJobSaved = (job) => {
        const jobId = typeof job === "string" ? job : job?.id;
        return savedJobIds.has(jobId);
    };

    return (
        <SavedJobsContext.Provider value={{ savedJobs, toggleSaveJob, isJobSaved, loading, refreshSavedJobs: fetchSavedJobs }}>
            {children}
        </SavedJobsContext.Provider>
    );
};
