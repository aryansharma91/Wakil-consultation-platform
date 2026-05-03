<!-- Bearer Token -->
A Bearer Token is a type of authentication token used in APIs—especially in web apps like the one you're building with Express.

🧠 Simple Meaning

👉 A Bearer Token = proof of identity

If you have the token → you are allowed to access protected data.

🔐 Why “Bearer”?

“Bearer” means:

Whoever holds (bears) the token gets access

## 🔹 Create Blog (Admin only)
POST /api/blogs
Authorization: Bearer TOKEN

## Get Blogs (Public)
GET /api/blogs

## 🔹 Update Blog
PUT /api/blogs/:id

## 🔹 Delete Blog
DELETE /api/blogs/:id