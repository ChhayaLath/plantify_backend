const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const cors = require('cors');
const dotenv = require('dotenv');
const signupRoute = require('./routes/signup');
const loginRoute = require('./routes/login');
const plantsRoute = require('./routes/plants');

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false, 
    sameSite: 'lax' 
  }
}));


mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Session endpoint
app.get('/api/auth/session', (req, res) => {
  console.log("Session check:", req.session.user); // Debug session
  if (req.session.user) {
    res.json({ 
      loggedIn: true,
      role: req.session.user.role || 'customer' // Add role to session response
    });
  } else {
    res.json({ loggedIn: false });
  }
});

// Routes
app.use('/signup', signupRoute);
app.use('/login', loginRoute);
app.use('/api/plants', plantsRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
