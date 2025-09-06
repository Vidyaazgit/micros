import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
const PORT = process.env.PORT || 5009;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const swaggerDefinition = {
  openapi: '3.0.0',
  info: { title: 'Security Service', version: '1.0.0', description: 'Handles auth/security' },
  servers: [{ url: `http://localhost:${PORT}`, description: 'Local' }]
};
const swaggerSpec = swaggerJSDoc({ definition: swaggerDefinition, apis: [] });
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'security' }));
app.post('/api/v1/login', (req, res) => {
  const { username } = req.body || {};
  res.json({ token: `fake-token-for-${username || 'user'}` });
});

app.listen(PORT, () => {
  console.log(`Security service on ${PORT}`);
  console.log(`Swagger: http://localhost:${PORT}/docs`);
});
