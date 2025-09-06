import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
const PORT = process.env.PORT || 5008;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const swaggerDefinition = {
  openapi: '3.0.0',
  info: { title: 'Orders Service', version: '1.0.0', description: 'Handles orders' },
  servers: [{ url: `http://localhost:${PORT}`, description: 'Local' }]
};
const swaggerSpec = swaggerJSDoc({ definition: swaggerDefinition, apis: [] });
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'orders' }));
app.get('/api/v1/orders', (req, res) => {
  res.json([{ id: 'o1', status: 'pending' }, { id: 'o2', status: 'shipped' }]);
});

app.listen(PORT, () => {
  console.log(`Orders service on ${PORT}`);
  console.log(`Swagger: http://localhost:${PORT}/docs`);
});
