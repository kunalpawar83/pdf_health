const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const reportsRoutes = require('./routes/report.routes.js');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/reports', express.static(path.join(__dirname, 'reports')));
app.get('/', (req, res) => {
    res.send('Assessment Management System API is running!');
});

app.use('/api/auth', authRoutes);
app.use('/api/reports', reportsRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});