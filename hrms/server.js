import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
const PORT = process.env.PORT || 5005;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const swaggerDefinition = {
  openapi: '3.0.0',
  info: { title: 'HRMS Service', version: '1.0.0', description: 'Handles HR operations' },
  servers: [{ url: `http://localhost:${PORT}`, description: 'Local' }]
};
const swaggerSpec = swaggerJSDoc({ definition: swaggerDefinition, apis: [] });
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'hrms' }));
app.get('/api/v1/employees', (req, res) => {
  res.json([{ id: 'e1', name: 'John' }, { id: 'e2', name: 'Jane' }]);
});

app.listen(PORT, () => {
  console.log(`HRMS service on ${PORT}`);
  console.log(`Swagger: http://localhost:${PORT}/docs`);
});
