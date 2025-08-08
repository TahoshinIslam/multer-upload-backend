import express from 'express';
import router from './routes/index.js';
import path from 'path';

const app = express();

app.use(express.json());
app.use('/uploads', express.static(path.resolve('src/uploads')));
app.use('/', router);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

export default app;