// TODO: add blog controller functions here
const Blog = require("../models/blog.model");

// CREATE BLOG (Admin only)
exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    const blog = await Blog.create({
      title,
      content,
      author: req.user._id,
    });

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// GET ALL BLOGS (Public)
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "name email");
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// GET SINGLE BLOG
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate(
      "author",
      "name email"
    );

    if (!blog) return res.status(404).json({ msg: "Blog not found" });

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// UPDATE BLOG (Admin)
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) return res.status(404).json({ msg: "Blog not found" });

    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;

    await blog.save();

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// DELETE BLOG (Admin)
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) return res.status(404).json({ msg: "Blog not found" });

    await blog.deleteOne();

    res.status(200).json({ msg: "Blog deleted" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// module.exports = {};
