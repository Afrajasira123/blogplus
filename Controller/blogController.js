import Blog from "../models/Blog.js";

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Blog.find();
    if (posts.length < 1) throw new Error("No post found");
    res.status(200).json(posts);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

export const addPost = async (req, res) => {
  try {
    const { title, content, author } = req.body;
    const newPost = await Blog.create({
      title: title,
      content: content,
      author: author,
      date: new Date(),
    });
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json;
  }
};

export const getSpecificPost = async (req, res) => {
  try {
    const id = req.params.id;
    // const post = posts.find((item) => item.id === id);
    const post = await Blog.findById(id);
    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ error: `Post with id ${id} not found.` });
    }
    // res.render("index.ejs", { post });
  } catch (error) {
    res.render("index.ejs", { error: error.response });
  }
};

export const editPost = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, content, author } = req.body;
    const searchPost = await Blog.findById(id);
    if (!searchPost) throw new Error("No Post Found");
    searchPost.title = title;
    searchPost.content = content;
    searchPost.author = author;
    await searchPost.save();

    res.status(200).json(searchPost);
  } catch (error) {
    res.status(500).json({ message: "Error fetching posts" });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Blog.findByIdAndDelete(id);
    if (!post) throw new Error("No post found");
    res.status(200).json({ msg: "success", post }); // Successful deletion (The response server.js is expecting)
  } catch (error) {
    res.status(404).json({ error: `Post with id ${id} not found.` });
  }
};
