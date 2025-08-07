const express = require('express');
const cors = require('cors');
const internRoutes = require('./Routes/internRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/interns', require('./Routes/internRoutes'));


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
