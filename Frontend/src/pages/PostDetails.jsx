import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useCommunity } from "@/context/CommunityContext";
import { useParams, Link } from "react-router-dom";
import { IconArrowLeft, IconThumbUp, IconThumbDown, IconMessageCircle, IconSend, IconHeart, IconTrash } from "@tabler/icons-react";

export default function PostDetails() {
    const { id } = useParams();
    const { posts, comments, addComment, votePost, likeComment, deleteComment, loadingVotes } = useCommunity();
    const [newComment, setNewComment] = useState("");

    const post = posts.find(p => p.id === id);
    const postComments = comments[id] || [];
    const isVoting = loadingVotes.has(id);

    if (!post) return <div className="min-h-screen flex items-center justify-center text-gray-500">Post not found</div>;

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;
        addComment(post.id, newComment);
        setNewComment("");
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">

            <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">

                <Link to="/community" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 font-medium transition-colors">
                    <IconArrowLeft size={20} /> Back to Community
                </Link>

                {/* POST CARD */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-0 overflow-hidden flex mb-8">
                    {/* Vote Column */}
                    <div className="bg-gray-50/50 w-16 flex flex-col items-center pt-6 gap-2 border-r border-gray-100">
                        <button disabled={isVoting} onClick={() => votePost(post.id, 'like')} className="text-gray-400 hover:text-blue-500 hover:bg-blue-50 p-2 rounded-full transition-colors disabled:opacity-50"><IconThumbUp size={24} /></button>
                        <span className="font-bold text-gray-700 text-lg">{post.likes}</span>
                        <button disabled={isVoting} onClick={() => votePost(post.id, 'dislike')} className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors disabled:opacity-50"><IconThumbDown size={24} /></button>
                    </div>

                    {/* Content Column */}
                    <div className="p-8 flex-1">
                        <div className="flex items-center gap-3 mb-4 text-sm">
                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-bold text-xs uppercase tracking-wide">{post.category}</span>
                            <span className="text-gray-400">Posted by <span className="text-gray-900 font-bold">{post.author}</span></span>
                            <span className="text-gray-300">|</span>
                            <span className="text-gray-500">{post.time}</span>
                        </div>

                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-tight">
                            {post.title}
                        </h1>

                        <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed mb-6">
                            <p>{post.content}</p>
                        </div>
                    </div>
                </div>

                {/* COMMENTS SECTION */}
                <div className="bg-gray-100 rounded-xl p-6 md:p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <IconMessageCircle className="text-blue-600" /> {post.comments} Comments
                    </h3>

                    {/* Comment Form */}
                    <form onSubmit={handleCommentSubmit} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-8 flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold flex-shrink-0">Y</div>
                        <div className="flex-1">
                            <textarea
                                value={newComment}
                                onChange={e => setNewComment(e.target.value)}
                                placeholder="Add to the discussion..."
                                rows="2"
                                className="w-full resize-none outline-none text-gray-700 placeholder:text-gray-400"
                            ></textarea>
                            <div className="flex justify-end pt-2 border-t border-gray-100 mt-2">
                                <button type="submit" disabled={!newComment.trim()} className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed">
                                    <IconSend size={16} /> Comment
                                </button>
                            </div>
                        </div>
                    </form>

                    {/* Comments List */}
                    <div className="space-y-4">
                        {postComments.map(comment => (
                            <div key={comment.id} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">
                                    {comment.author[0]}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-bold text-gray-900 text-sm">{comment.author}</span>
                                        <span className="text-xs text-gray-400">{comment.time}</span>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">{comment.text}</p>
                                    <div className="flex items-center gap-4 mt-3">
                                        <button onClick={() => likeComment(post.id, comment.id)} className="text-xs font-bold text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors">
                                            <IconHeart size={14} /> {comment.likes}
                                        </button>
                                        <button className="text-xs font-bold text-gray-400 hover:text-gray-600">Reply</button>
                                        <button onClick={() => deleteComment(post.id, comment.id)} className="text-xs font-bold text-gray-400 hover:text-red-600 flex items-center gap-1 ml-auto">
                                            <IconTrash size={14} /> Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
