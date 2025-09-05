// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const productRoutes = require('./routes/productRoutes');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes קיימים
app.use('/api/products', productRoutes);

// ====================
// סכמת טופס קשר
// ====================
const contactSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// מודל חדש ושמירה באוסף "contactforms"
const ContactForm = mongoose.model('ContactForm', contactSchema);

// Route לשמירה
app.post('/api/contact', async (req, res) => {
  try {
    const contact = new ContactForm(req.body);
    await contact.save();
    res.status(201).json({ message: 'Contact saved successfully', contact });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error saving contact' });
  }
});


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
}).catch(err => {
  console.error(err);
});
