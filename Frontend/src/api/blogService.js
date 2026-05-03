import api from './api';

// ─── Public ───────────────────────────────────────────────────────────────────

/** Fetch all published blogs */
export const getBlogs = () => api.get('/blogs');

/** Fetch a single blog by MongoDB _id */
export const getBlogById = (id) => api.get(`/blogs/${id}`);

// ─── Admin (token is auto-attached by the axios interceptor) ─────────────────

/**
 * Create a new blog post.
 * @param {{ title: string, content: string }} data
 */
export const createBlog = (data) => api.post('/blogs', data);

/**
 * Update an existing blog post.
 * @param {string} id
 * @param {{ title?: string, content?: string }} data
 */
export const updateBlog = (id, data) => api.put(`/blogs/${id}`, data);

/**
 * Permanently delete a blog post.
 * @param {string} id
 */
export const deleteBlog = (id) => api.delete(`/blogs/${id}`);
