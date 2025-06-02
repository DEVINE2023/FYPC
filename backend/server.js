const express = require('express');
const cors = require('cors');
const connectDB = require('./db'); 
const User = require('./model/user.js');
const Bicycle = require('./model/bicycle.js');
const Accessory = require('./model/accessory.js'); 

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Sign-up endpoint
app.post('/sign-up', async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }
    try {
        const newUser = new User({ name, email, password });
        await newUser.save();
        return res.status(201).json({ message: 'Sign-up successful' });
    } catch (error) {
        console.error('Error saving user:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

// Sign-in endpoint
app.post('/sign-in', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        //  Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // 🔐 Compare password (if using hashing, use bcrypt.compare here)
        if (user.password !== password) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // ✅ Success
        return res.status(200).json({ message: 'Sign-in successful', user });
    } catch (error) {
        console.error('Sign-in error:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

// create bicycle 
app.post('/bicycle', async (req, res) => {
    const { bicyclename, price, model,imgUrl,type} = req.body;
    if (!bicyclename) {
        return res.status(400).json({ message: 'Bicycle name is required!' });
    }
    try {
        const newBicycle = new Bicycle({ bicyclename, price, model, imageURL: imgUrl, type });
        await newBicycle.save();
        return res.status(201).json({ message: 'Bicycle successful' });

    } catch (error) {
        console.error('Error saving user:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

// Get all bicycles
app.get('/bicycle', async (req, res) => {
    try {
        const bicycles = await Bicycle.find();
        return res.status(200).json(bicycles);
    } catch (error) {
        console.error('Error fetching bicycles:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

//  Create Bicycle Accessory endpoint
app.post('/accessory', async (req, res) => {
  const { name, price, category, imageURL } = req.body;
  if (!name || !price || !category) {
    return res.status(400).json({ message: 'Name, price and category are required!' });
  }

  try {
    const newAccessory = new Accessory({ name, price, category, imageURL });
    await newAccessory.save();
    return res.status(201).json({ message: 'Accessory added successfully!' });
  } catch (error) {
    console.error('Error saving accessory:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// Get all accessories
app.get('/accessory', async (req, res) => {
    try {
        const accessories = await Accessory.find();
        return res.status(200).json(accessories);
    } catch (error) {
        console.error('Error fetching accessories:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
});


// ✅ Connect to DB and start the server
const startServer = async () => {
    await connectDB(); // <-- Ensures DB is connected first
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};

startServer();
