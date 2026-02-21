import { Comment, userModel, Post } from "../../DB/models/index.js";
import { Op } from "sequelize";

export const bulkCreate = async (req, res, next) => {
    const { comments } = req.body;
    await Comment.bulkCreate(comments);
    res.status(201).json({ message: "comments created" });
};

export const updateComment = async (req, res, next) => {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    const comment = await Comment.findByPk(commentId);
    if (!comment) return res.status(404).json({ message: "comment not found" });

    if (comment.userId != userId) {
        return res.status(403).json({ message: "You are not authorized to update this comment" });
    }

    comment.content = content;
    await comment.save();
    res.status(200).json({ message: "Comment updated", comment });
};

export const findOrCreate = async (req, res, next) => {
    const { postId, userId, content } = req.body;
    const [comment, created] = await Comment.findOrCreate({
        where: { postId, userId, content },
        defaults: { postId, userId, content }
    });
    res.status(200).json({ comment, created });
};

export const searchComments = async (req, res, next) => {
    const { word } = req.query;
    const { count, rows } = await Comment.findAndCountAll({
        where: {
            content: { [Op.like]: `%${word}%` }
        }
    });
    if (count === 0) return res.status(404).json({ message: "no comments found" });
    res.status(200).json({ count, comments: rows });
};

export const getRecentComments = async (req, res, next) => {
    const { postId } = req.params;
    const comments = await Comment.findAll({
        where: { postId },
        order: [['createdAt', 'DESC']],
        limit: 3
    });
    res.status(200).json(comments);
};

export const getCommentDetails = async (req, res, next) => {
    const { id } = req.params;
    const comment = await Comment.findByPk(id, {
        include: [
            { model: userModel, attributes: ['id', 'name', 'email'] },
            { model: Post, attributes: ['id', 'title', 'content'] }
        ]
    });
    if (!comment) return res.status(404).json({ message: "no comment found" });
    res.status(200).json(comment);
};