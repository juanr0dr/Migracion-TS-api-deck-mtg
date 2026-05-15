import 'dotenv/config';
import express, { Application } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import swaggerUi from 'swagger-ui-express';
import { specs } from './swagger.js'; 
import authRoutes from './routes/auth-routes.js';
import deckRoutes from './routes/deck-routes.js';

// 1. Inicializamos la aplicación con su tipo
const app: Application = express();
const PORT = process.env.PORT || 3000;

// 2. Middlewares globales
app.use(cors()); 
app.use(express.json()); 

// 3. Conexión a la base de datos tipando la URI
const mongoUri = process.env.MONGO_URI as string;

mongoose.connect(mongoUri)
    .then(() => console.log('Conectado exitosamente a MongoDB Atlas'))
    .catch((error) => console.error('Error conectando a MongoDB:', error));

// Le decimos a Express dónde buscar los archivos de la página web
app.use(express.static('public'));

app.use('/auth', authRoutes);
app.use('/decks', deckRoutes);

// Ruta para ver la documentación visual
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// 5. Levantar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto http://localhost:${PORT}`);
});