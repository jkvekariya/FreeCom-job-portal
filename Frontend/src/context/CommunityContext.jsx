import { createContext, useContext, useState, useEffect } from "react";
import { useToast } from "./ToastContext";
import { io } from "socket.io-client";

const CommunityContext = createContext();
const socket = io("http://localhost:4000"); // Connect to backend socket

export const CommunityProvider = ({ children }) => {
    const toast = useToast();
    const [posts, setPosts] = useState([]);
    const [comments, setComments] = useState({});
    const [loadingVotes, setLoadingVotes] = useState(new Set());

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch("http://localhost:4000/api/community/posts");
                const data = await res.json();
                setPosts(data);

                const commentsObj = {};
                data.forEach(p => {
                    commentsObj[p.id] = p.commentsData || [];
                });
                setComments(commentsObj);
            } catch (error) {
                console.error("Failed to fetch posts", error);
            }
        };

        fetchPosts();

        // Socket listeners
        socket.on("new_community_post", (post) => {
            setPosts(prev => [{
                id: post.id,
                title: post.title,
                content: post.content,
                category: post.category,
                author: post.user?.userName || post.company?.companyName || "Unknown",
                role: post.user ? "User" : (post.company ? "Company" : "Unknown"),
                likes: 0,
                dislikes: 0,
                comments: 0,
                time: "Just now"
            }, ...prev]);
        });

        socket.on("new_community_comment", ({ postId, comment }) => {
            const frontendComment = {
                id: comment.id,
                text: comment.content,
                author: comment.user?.userName || comment.company?.companyName || "Unknown",
                time: "Just now"
            };

            setComments(prev => ({
                ...prev,
                [postId]: [...(prev[postId] || []), frontendComment]
            }));

            setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: p.comments + 1 } : p));
        });

        socket.on("update_community_vote", ({ postId }) => {
            fetchPosts();
        });

        return () => {
            socket.off("new_community_post");
            socket.off("new_community_comment");
            socket.off("update_community_vote");
        };
    }, []);

    const getUserData = () => {
        const userStr = localStorage.getItem("user");
        if (!userStr) return { userId: null, companyId: null };
        const u = JSON.parse(userStr);
        return {
            userId: u.role === "user" ? u.id : null,
            companyId: u.role === "company" ? u.id : null
        };
    };

    const addPost = async (newPost) => {
        const { userId, companyId } = getUserData();
        if (!userId && !companyId) {
            toast.error("Please login to post.");
            return;
        }

        try {
            const res = await fetch("http://localhost:4000/api/community/posts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: newPost.title,
                    content: newPost.content,
                    category: newPost.category,
                    userId,
                    companyId
                })
            });
            if (res.ok) {
                toast.success("Post created successfully! 🚀");
            } else {
                toast.error("Failed to create post");
            }
        } catch (error) {
            toast.error("Failed to create post");
        }
    };

    const addComment = async (postId, text) => {
        const { userId, companyId } = getUserData();
        if (!userId && !companyId) {
            toast.error("Please login to comment.");
            return;
        }

        try {
            const res = await fetch(`http://localhost:4000/api/community/posts/${postId}/comments`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    content: text,
                    userId,
                    companyId
                })
            });
            if (res.ok) {
                toast.success("Comment added!");
            } else {
                toast.error("Failed to add comment");
            }
        } catch (error) {
            toast.error("Failed to add comment");
        }
    };

    const votePost = async (postId, type) => {
        const { userId, companyId } = getUserData();
        if (!userId && !companyId) {
            toast.error("Please login to vote.");
            return;
        }

        if (loadingVotes.has(postId)) {
            return; // Prevent rapid clicking
        }

        setLoadingVotes(prev => new Set(prev).add(postId));

        try {
            const res = await fetch(`http://localhost:4000/api/community/posts/${postId}/vote`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    type,
                    userId,
                    companyId
                })
            });
            if (!res.ok) {
                const data = await res.json();
                toast.error(data.error || "Failed to register vote");
            }
        } catch (error) {
            console.error("Failed to vote", error);
            toast.error("Failed to register vote");
        } finally {
            setLoadingVotes(prev => {
                const newSet = new Set(prev);
                newSet.delete(postId);
                return newSet;
            });
        }
    };

    // Kept for UI compatibility, not backed by DB for now
    const likeComment = (postId, commentId) => {
        setComments(prev => ({
            ...prev,
            [postId]: prev[postId].map(c =>
                c.id === commentId ? { ...c, likes: (c.likes || 0) + 1 } : c
            )
        }));
    };

    const deleteComment = (postId, commentId) => {
        setComments(prev => ({
            ...prev,
            [postId]: prev[postId].filter(c => c.id !== commentId)
        }));
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: Math.max(0, p.comments - 1) } : p));
        toast.success("Comment deleted");
    };

    return (
        <CommunityContext.Provider value={{ posts, comments, addPost, addComment, votePost, likeComment, deleteComment, loadingVotes }}>
            {children}
        </CommunityContext.Provider>
    );
};

export const useCommunity = () => useContext(CommunityContext);
