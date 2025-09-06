import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Swagger Setup
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Courses Service',
    version: '1.0.0',
    description: 'Manages courses',
  },
  servers: [
    { url: `http://localhost:${PORT}`, description: 'Local' }
  ]
};

const swaggerSpec = swaggerJSDoc({ definition: swaggerDefinition, apis: [] });
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'courses' }));

// Sample routes
app.get('/api/v1/courses', (req, res) => {
  res.json([
    { id: 1, title: 'Node.js Basics' },
    { id: 2, title: 'Advanced Express' }
  ]);
});

app.listen(PORT, () => {
  console.log(`Courses service on ${PORT}`);
  console.log(`Swagger: http://localhost:${PORT}/docs`);
});
