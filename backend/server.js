
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let posts = [
    { id: 1, title: "Welcome Devarsh 🚀", content: "This is your Docker Blog App!" }
];

app.get('/posts', (req, res) => {
    res.json(posts);
});

app.post('/posts', (req, res) => {
    const newPost = { id: posts.length + 1, ...req.body };
    posts.push(newPost);
    res.json(newPost);
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
