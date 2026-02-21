import { Post, userModel, Comment } from "../../DB/models/index.js";
import { sequelize } from "../../DB/connection.js";

export const createPost = async (req, res, next) => {
    const { title, content, userId } = req.body;
    const post = await Post.create({ title, content, userId });
    res.status(201).json({ message: "Post created successfully", post });
};

export const deletePost = async (req, res, next) => {
    const { postId } = req.params;
    const { userId } = req.body;
    
    const post = await Post.findByPk(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.userId != userId) {
        return res.status(403).json({ message: "You are not authorized to delete this post" });
    }

    await post.destroy();
    res.status(200).json({ message: "Post deleted" });
};

export const getPostsDetails = async (req, res, next) => {
    const posts = await Post.findAll({
        attributes: ['id', 'title'],
        include: [
            { model: userModel, attributes: ['id', 'name'] },
            { model: Comment, attributes: ['id', 'content'] }
        ]
    });
    res.status(200).json(posts);
};

export const getPostCommentCount = async (req, res, next) => {
    const posts = await Post.findAll({
        attributes: [
            'id', 
            'title',
            [sequelize.fn('COUNT', sequelize.col('Comments.id')), 'commentCount']
        ],
        include: [{ model: Comment, attributes: [] }],
        group: ['Post.id']
    });
    res.status(200).json(posts);
};