const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

//Middleware
app.use(bodyParser.json());
app.use(cors());

//DB Connection
connectDB();

//Routes
app.use('/api/students', require('./routes/student.routes'));

//Start Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});