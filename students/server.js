import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Swagger Setup
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Students Service',
    version: '1.0.0',
    description: 'Manages students',
  },
  servers: [
    { url: `http://localhost:${PORT}`, description: 'Local' }
  ]
};

const swaggerSpec = swaggerJSDoc({ definition: swaggerDefinition, apis: [] });
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'students' }));

// Sample routes
app.get('/api/v1/students', (req, res) => {
  res.json([
    { id: 's1', name: 'Alice' },
    { id: 's2', name: 'Bob' }
  ]);
});

app.listen(PORT, () => {
  console.log(`Students service on ${PORT}`);
  console.log(`Swagger: http://localhost:${PORT}/docs`);
});
