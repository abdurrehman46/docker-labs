const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo:27017/practice_db';

const VisitSchema = new mongoose.Schema({
  count: { type: Number, default: 0 }
});
const Visit = mongoose.model('Visit', VisitSchema);

app.get('/', async (req, res) => {
  try {
    let doc = await Visit.findOne();
    if (!doc) doc = await Visit.create({ count: 0 });
    doc.count += 1;
    await doc.save();
    res.json({
      message: 'Node.js + MongoDB Docker Compose is live!',
      totalVisits: doc.count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

mongoose.connect(MONGO_URL)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
