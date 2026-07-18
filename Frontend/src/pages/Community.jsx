import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useCommunity } from "@/context/CommunityContext";
import {
    IconMessageCircle, IconThumbUp, IconThumbDown, IconMessage, IconSearch,
    IconPlus, IconHash, IconTrendingUp, IconUser, IconFilter
} from "@tabler/icons-react";
import { Link } from "react-router-dom";

const categories = ["All", "General", "Career Advice", "Interview Prep", "Tech Stack", "Salary Talk"];

export default function Community() {
    const { posts, votePost, addPost, loadingVotes } = useCommunity();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [isCreateModalOpen, setCreateModalOpen] = useState(false);

    // Filter Logic
    const filteredPosts = selectedCategory === "All"
        ? posts
        : posts.filter(p => p.category === selectedCategory);

    // Sort by Likes (Highest first)
    const sortedPosts = [...filteredPosts].sort((a, b) => b.likes - a.likes);

    // Form State
    const [newPostTitle, setNewPostTitle] = useState("");
    const [newPostContent, setNewPostContent] = useState("");
    const [newPostCategory, setNewPostCategory] = useState("General");

    const handleCreatePost = (e) => {
        e.preventDefault();
        addPost({
            title: newPostTitle,
            content: newPostContent,
            category: newPostCategory,
            author: "You"
        });
        setCreateModalOpen(false);
        setNewPostTitle("");
        setNewPostContent("");
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">

            <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">

                {/* LEFT SIDEBAR - CATEGORIES */}
                <div className="hidden lg:block space-y-6 sticky top-24 h-fit">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <IconHash size={20} className="text-blue-600" /> Categories
                        </h2>
                        <nav className="space-y-1">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === cat
                                        ? "bg-blue-50 text-blue-700 font-bold"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-md p-6 text-white text-center">
                        <h3 className="font-bold text-lg mb-2">Have something to share?</h3>
                        <p className="text-blue-100 text-sm mb-4">Ask a question or share your knowledge with the community.</p>
                        <button
                            onClick={() => setCreateModalOpen(true)}
                            className="bg-white text-blue-600 px-6 py-2 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors w-full flex items-center justify-center gap-2"
                        >
                            <IconPlus size={18} /> Create Post
                        </button>
                    </div>
                </div>

                {/* MAIN FEED - CENTER */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Search & Mobile Filter */}
                    <div className="flex gap-4">
                        <div className="flex-1 relative">
                            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search discussions..."
                                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none shadow-sm"
                            />
                        </div>
                        <button
                            className="lg:hidden bg-white px-4 py-3 border border-gray-200 rounded-xl shadow-sm text-gray-600"
                            onClick={() => {/* Mobile menu toggle logic */ }}
                        >
                            <IconFilter size={20} />
                        </button>
                    </div>

                    {/* Posts List */}
                    <div className="space-y-4">
                        {sortedPosts.map(post => (
                            <div key={post.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-0 overflow-hidden flex">
                                {/* Vote Column */}
                                <div className="bg-gray-50/50 w-14 flex flex-col items-center pt-4 gap-1 border-r border-gray-100">
                                    <button disabled={loadingVotes && loadingVotes.has(post.id)} onClick={() => votePost(post.id, 'like')} className="text-gray-400 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded transition-colors disabled:opacity-50"><IconThumbUp size={20} /></button>
                                    <span className="font-bold text-gray-700 text-sm">{post.likes}</span>
                                    <button disabled={loadingVotes && loadingVotes.has(post.id)} onClick={() => votePost(post.id, 'dislike')} className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors disabled:opacity-50"><IconThumbDown size={20} /></button>
                                </div>

                                {/* Content Column */}
                                <div className="p-5 flex-1">
                                    <div className="flex items-center gap-2 mb-2 text-xs">
                                        <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">{post.category}</span>
                                        <span className="text-gray-400">• Posted by <span className="text-gray-600 font-medium hover:underline cursor-pointer">{post.author}</span></span>
                                        <span className="text-gray-400">• {post.time}</span>
                                    </div>
                                    <Link to={`/community/post/${post.id}`}>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug hover:text-blue-600 cursor-pointer transition-colors">
                                            {post.title}
                                        </h3>
                                    </Link>
                                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                                        {post.content}
                                    </p>

                                    <div className="flex items-center gap-4 text-gray-500 text-sm font-medium">
                                        <Link to={`/community/post/${post.id}`} className="flex items-center gap-1.5 hover:bg-gray-100 px-2 py-1 rounded transition-colors">
                                            <IconMessage size={18} /> {post.comments} Comments
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                {/* RIGHT SIDEBAR - TRENDING */}
                <div className="hidden lg:block space-y-6 sticky top-24 h-fit">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <IconTrendingUp size={20} className="text-orange-500" /> Trending Topics
                        </h3>
                        <ul className="space-y-3">
                            <li className="text-sm text-gray-600 hover:text-blue-600 cursor-pointer font-medium truncate">
                                #1. Tech Layoffs 2024
                            </li>
                            <li className="text-sm text-gray-600 hover:text-blue-600 cursor-pointer font-medium truncate">
                                #2. React 19 Features
                            </li>
                            <li className="text-sm text-gray-600 hover:text-blue-600 cursor-pointer font-medium truncate">
                                #3. Remote Work Visas
                            </li>
                            <li className="text-sm text-gray-600 hover:text-blue-600 cursor-pointer font-medium truncate">
                                #4. Best LeetCode Alternatives
                            </li>
                        </ul>
                    </div>

                    {/* <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <IconUser size={20} className="text-purple-500" /> Top Contributors
                        </h3>
                        <div className="space-y-3">
                            {["Alex Dev", "Sarah Design", "Mike CTO"].map((name, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">{name[0]}</div>
                                    <div className="text-sm font-medium text-gray-700">{name}</div>
                                </div>
                            ))}
                        </div>
                    </div> */}
                </div>

            </div>

            {/* CREATE POST MODAL */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setCreateModalOpen(false)}></div>
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900">Create a New Discussion</h3>
                        </div>
                        <form onSubmit={handleCreatePost} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. How to handle salary negotiation?"
                                    value={newPostTitle}
                                    onChange={e => setNewPostTitle(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select
                                    value={newPostCategory}
                                    onChange={e => setNewPostCategory(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                                >
                                    {categories.filter(c => c !== "All").map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                                <textarea
                                    rows="5"
                                    required
                                    placeholder="Share your thoughts or ask a question..."
                                    value={newPostContent}
                                    onChange={e => setNewPostContent(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none font-sans"
                                ></textarea>
                            </div>
                            <div className="pt-2 flex justify-end gap-3">
                                <button type="button" onClick={() => setCreateModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors">Cancel</button>
                                <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">Post Discussion</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}
