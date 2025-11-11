import { Router } from "express";
import {
  addPost,
  deletePost,
  editPost,
  getAllPosts,
  getSpecificPost,
} from "../Controller/blogController.js";

const router = Router();

//CHALLENGE 1: GET All posts
router.get("/", getAllPosts);

//CHALLENGE 2: GET a specific post by id
router.get("/:id", getSpecificPost);

//CHALLENGE 3: POST a new post
router.post("/", addPost);

//CHALLENGE 4: PATCH a post when you just want to update one parameter
router.patch("/:id", editPost);

//CHALLENGE 5: DELETE a specific post by providing the post id.
router.delete("/:id", deletePost);

export default router;
