const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getAllPosts = async (req, res) => {
    try {
        const posts = await prisma.communityPost.findMany({
            orderBy: { createdAt: "desc" },
            include: {
                user: { select: { userName: true } },
                company: { select: { companyName: true } },
                comments: {
                    include: {
                        user: { select: { userName: true } },
                        company: { select: { companyName: true } }
                    },
                    orderBy: { createdAt: "asc" }
                },
                votes: true
            }
        });

        // Transform data to fit the frontend expectations
        const formattedPosts = posts.map(post => {
            const upvotes = post.votes.filter(v => v.type === 'like').length;
            const downvotes = post.votes.filter(v => v.type === 'dislike').length;

            return {
                id: post.id,
                title: post.title,
                content: post.content,
                category: post.category,
                author: post.user?.userName || post.company?.companyName || "Unknown",
                role: post.user ? "User" : (post.company ? "Company" : "Unknown"),
                likes: upvotes,
                dislikes: downvotes,
                comments: post.comments.length,
                commentsData: post.comments.map(c => ({
                    id: c.id,
                    text: c.content,
                    author: c.user?.userName || c.company?.companyName || "Unknown",
                    time: new Date(c.createdAt).toLocaleString(),
                })),
                time: new Date(post.createdAt).toLocaleString()
            };
        });

        res.status(200).json(formattedPosts);
    } catch (error) {
        console.error("Get posts error:", error);
        res.status(500).json({ error: "Failed to fetch posts." });
    }
};

exports.createPost = async (req, res) => {
    try {
        const { title, content, category, userId, companyId } = req.body;

        if (!userId && !companyId) {
            return res.status(400).json({ error: "User ID or Company ID is required." });
        }

        const post = await prisma.communityPost.create({
            data: {
                title,
                content,
                category: category || "General",
                userId: userId || null,
                companyId: companyId || null
            },
            include: {
                user: { select: { userName: true } },
                company: { select: { companyName: true } },
                comments: true,
                votes: true
            }
        });

        // Emit via socket
        const io = req.app.get("io");
        if (io) {
            io.emit("new_community_post", post);
        }

        res.status(201).json({ message: "Post created successfully", post });
    } catch (error) {
        console.error("Create post error:", error);
        res.status(500).json({ error: "Failed to create post." });
    }
}

exports.addComment = async (req, res) => {
    try {
        const { postId } = req.params;
        const { content, userId, companyId } = req.body;

        if (!userId && !companyId) {
            return res.status(400).json({ error: "User ID or Company ID is required." });
        }

        const comment = await prisma.communityComment.create({
            data: {
                content,
                postId,
                userId: userId || null,
                companyId: companyId || null
            },
            include: {
                user: { select: { userName: true } },
                company: { select: { companyName: true } }
            }
        });

        const io = req.app.get("io");
        if (io) {
            io.emit("new_community_comment", { postId, comment });
        }

        res.status(201).json({ message: "Comment added successfully", comment });
    } catch (error) {
        console.error("Add comment error:", error);
        res.status(500).json({ error: "Failed to add comment." });
    }
};

exports.votePost = async (req, res) => {
    try {
        const { postId } = req.params;
        const { type, userId, companyId } = req.body; // type: 'like' or 'dislike'

        if (!['like', 'dislike'].includes(type)) {
            return res.status(400).json({ error: "Invalid vote type." });
        }

        if (!userId && !companyId) {
            return res.status(400).json({ error: "User ID or Company ID is required." });
        }

        // Check existing vote
        const existingVote = await prisma.communityVote.findFirst({
            where: {
                postId,
                userId: userId || undefined,
                companyId: companyId || undefined
            }
        });

        if (existingVote) {
            if (existingVote.type === type) {
                // Remove vote if clicking same button
                await prisma.communityVote.delete({ where: { id: existingVote.id } });
            } else {
                // Update vote type
                await prisma.communityVote.update({
                    where: { id: existingVote.id },
                    data: { type }
                });
            }
        } else {
            await prisma.communityVote.create({
                data: {
                    type,
                    postId,
                    userId: userId || null,
                    companyId: companyId || null
                }
            });
        }

        const io = req.app.get("io");
        if (io) {
            io.emit("update_community_vote", { postId });
        }

        res.status(200).json({ message: "Vote registered successfully" });
    } catch (error) {
        console.error("Vote post error:", error);
        res.status(500).json({ error: "Failed to vote." });
    }
};
