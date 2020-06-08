require('dotenv').config();
const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');
const { initSocket } = require('./sockets/socket');
const logger = require('./utils/logger');

const port = process.env.PORT || 5000;
const server = http.createServer(app);
initSocket(server, process.env.CLIENT_URL || 'http://localhost:3000');
connectDB().then(() => server.listen(port, () => logger.info(`API listening on ${port}`)));
