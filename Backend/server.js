const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer'); 
const cloudinary = require('cloudinary').v2; 
require('dotenv').config();

const Post = require('./models/Post');

const app = express();

app.use(cors());
app.use(express.json());

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Atlas Connected!"))
  .catch(err => console.log("❌ Connection Error:", err));


app.post('/posts', upload.single('image'), async (req, res) => {
  try {
    let imageUrl = "";

    if (req.file) {
      const b64 = Buffer.from(req.file.buffer).toString("base64");
      let dataURI = "data:" + req.file.mimetype + ";base64," + b64;
      
      const response = await cloudinary.uploader.upload(dataURI, {
        folder: "blog_thumbnails",
      });
      imageUrl = response.secure_url; 
    }

    const newPost = await Post.create({
      title: req.body.title,
      content: req.body.content,
      authorId: req.body.authorId,
      image: imageUrl 
    });

    res.status(201).json(newPost);
  } catch (err) {
    console.error("❌ Asli Galti Terminal me Dekho:", err); 
    res.status(400).json({ error: err.message });
}
});



app.get('/posts', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.put('/posts/:id', upload.single('image'), async (req, res) => {
  try {
    let updateData = {
      title: req.body.title,
      content: req.body.content
    };

    if (req.file) {
      const b64 = Buffer.from(req.file.buffer).toString("base64");
      let dataURI = "data:" + req.file.mimetype + ";base64," + b64;
      const response = await cloudinary.uploader.upload(dataURI, { folder: "blog_thumbnails" });
      updateData.image = response.secure_url;
    }

    const updatedPost = await Post.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json({ message: "Post updated successfully!", updatedPost });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.delete('/posts/:id', async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted!" });
  } catch (err) {
    res.status(404).json({ error: "Post not found" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));