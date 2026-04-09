const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.Mongoose_uri )
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB', err)); 
  
  const userschema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
  });   

  const User = mongoose.model('User', userschema);

    // Register (simple store)
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const newUser = new User({ username, password });
  await newUser.save();

  res.json({ message: "User Registered" });
});

// Login (simple match)
app.post("/login", async (req, res) => {
  const { username, password } = req.body; 
    
    const user = await User.findOne({ username , password });

    if (user) {
     res.json({ message: 'login sucessfull' });
    }
    else {
        res.json({ message: 'Invalid username or password' });
    }
    });



  app.listen(5000, () => {
    console.log('Server is running on port 5000');
  });