import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
const PORT = process.env.PORT || 5003;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const swaggerDefinition = {
  openapi: '3.0.0',
  info: { title: 'Batch Service', version: '1.0.0', description: 'Handles batch operations' },
  servers: [{ url: `http://localhost:${PORT}`, description: 'Local' }]
};
const swaggerSpec = swaggerJSDoc({ definition: swaggerDefinition, apis: [] });
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'batch' }));
app.get('/api/v1/batches', (req, res) => {
  res.json([{ id: 'b1', name: 'Batch 1' }, { id: 'b2', name: 'Batch 2' }]);
});

app.listen(PORT, () => {
  console.log(`Batch service on ${PORT}`);
  console.log(`Swagger: http://localhost:${PORT}/docs`);
});
