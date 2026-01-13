import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Bienvenue sur mon API Express!' });
});

app.get('/user', (req, res) => {
  res.json({ 
    name: 'Hugo',
    role: 'développeur',
    status: 'actif'
  });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
}); 