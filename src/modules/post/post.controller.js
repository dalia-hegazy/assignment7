import { Router } from "express";
import * as postService from "./post.service.js";

const router = Router();

router.post('/', postService.createPost);
router.delete('/:postId', postService.deletePost);
router.get('/details', postService.getPostsDetails);
router.get('/comment-count', postService.getPostCommentCount);

export default router;