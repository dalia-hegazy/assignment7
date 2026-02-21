import { Router } from "express";
import * as commentService from "./comment.service.js";

const router = Router();

router.post('/', commentService.bulkCreate);
router.patch('/:commentId', commentService.updateComment);
router.post('/find-or-create', commentService.findOrCreate);
router.get('/search', commentService.searchComments);
router.get('/newest/:postId', commentService.getRecentComments);
router.get('/details/:id', commentService.getCommentDetails);

export default router;