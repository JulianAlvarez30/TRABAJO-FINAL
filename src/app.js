const express = require('express');
const cors = require('cors');
const tasksRoutes = require('./routes/tasks.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/tasks', tasksRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

module.exports = app;
