const mongoose = require("mongoose");  // ✅ ADD THIS LINE

const PostSchema = new mongoose.Schema({
    userId: String,
    content: String,
    image: String,
    likes: [String],
    comments: [
        {
            user: String,
            text: String
        }
    ],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Post", PostSchema);