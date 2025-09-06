import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
const PORT = process.env.PORT || 5004;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const swaggerDefinition = {
  openapi: '3.0.0',
  info: { title: 'Finance Service', version: '1.0.0', description: 'Handles finance operations' },
  servers: [{ url: `http://localhost:${PORT}`, description: 'Local' }]
};
const swaggerSpec = swaggerJSDoc({ definition: swaggerDefinition, apis: [] });
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'finance' }));
app.get('/api/v1/transactions', (req, res) => {
  res.json([{ id: 't1', amount: 99 }, { id: 't2', amount: 149 }]);
});

app.listen(PORT, () => {
  console.log(`Finance service on ${PORT}`);
  console.log(`Swagger: http://localhost:${PORT}/docs`);
});
