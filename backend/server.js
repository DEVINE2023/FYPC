// const express = require('express');
// const app = express();
// const PORT = process.env.PORT || 3000;

// app.use(express.json()); // Middleware to parse JSON requests

// // In-memory user storage
// const users = [];

// // Sign-in endpoint
// app.post('/sign-in', (req, res) => {
//     const { username, password } = req.body;
//     // Logic for user authentication goes here
//     // For now, just send a success response
//     res.json({ message: 'Sign-in successful', username });
// });

// // Sign-up endpoint
// app.post('/sign-up', (req, res) => {
//     const { username, password } = req.body;
//     // Validate input
//     if (!username || !password) {
//         return res.status(400).json({ message: 'Username and password are required.' });
//     }

//     // Check if user already exists
//     const existingUser = users.find(user => user.username === username);
//     if (existingUser) {
//         return res.status(400).json({ message: 'User already exists.' });
//     }

//     // Simulate saving the user
//     users.push({ username, password });
//     console.log(`User registered: ${username}`);

//     // Send success response
//     res.json({ message: 'Sign-up successful', username });
// });

// app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });
// </create_file >
const express = require('express')

const app = express()
app.listen(3000, () => {
    console.log("app is running");
})