const express = require('express');
const app = express();

// Route principale
app.get('/', (req, res) => {
  res.json({ message: 'Hello from CI/CD Lab!' });
});

// Route de santé (health check)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
