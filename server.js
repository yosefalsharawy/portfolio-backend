const express = require('express');
const app = express();
const cors = require('cors');
const dotEnv = require('dotenv');
dotEnv.config();
const port = process.env.PORT;
const connectDB = require('./config/db.config');
connectDB();
app.use(cors()); // allow all origins (for dev)

app.use(express.json());
app.use('/api/v1/uploads', express.static('uploads'));

app.use('/api/v1/project', require('./routes/project.route'));

app.use('/api/v1/contact', require('./routes/contact.route'));

app.use('/api/v1/service', require('./routes/service.route'));

app.use('/api/v1/about', require('./routes/about.route'));

app.listen(port, (_) => `server started at port ${port}`);
