const express = require('express');
const app = express();
const PORT = 3000;

// Раздаём статические файлы из папки public
app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});