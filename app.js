require('dotenv').config();
const express = require('express');
const { connectDB } = require('./src/config/db');
const { connectRabbitMQ } = require('./src/config/rabbitmq');
const routes = require('./src/routes');

const PORT=process.env.PORT || 3000

const app = express();

app.use(express.json());

// Routes
app.use('/', routes);

connectRabbitMQ();

// Health checks
app.get('/health', (req, res) => res.json({ status: 'OK' }));
app.get('/queue-health', async (req, res) => {
  const ok = channel && channel.connection;
  res.status(ok ? 200 : 500).json({ status: ok ? 'OK' : 'DOWN' });
});

connectDB().then(
  () => {
    app.listen(PORT, () => {
        console.log('Database connected successfully');
        console.log(`Server running on port ${PORT}`)
    });
  }
).catch(err => {
    console.log("Error connecting to database/server", err)
});