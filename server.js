const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // sirve tu index.html y assets

const museosRoutes = require('./routes/museos');
app.use('/museos', museosRoutes);

app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en: http://localhost:${port}`);
});
