import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
const PORT = process.env.PORT || 5006;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const swaggerDefinition = {
  openapi: '3.0.0',
  info: { title: 'Mailer Service', version: '1.0.0', description: 'Handles email sending' },
  servers: [{ url: `http://localhost:${PORT}`, description: 'Local' }]
};
const swaggerSpec = swaggerJSDoc({ definition: swaggerDefinition, apis: [] });
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'mailer' }));
app.post('/api/v1/send', (req, res) => {
  const { to, subject } = req.body || {};
  res.json({ status: 'queued', to, subject });
});

app.listen(PORT, () => {
  console.log(`Mailer service on ${PORT}`);
  console.log(`Swagger: http://localhost:${PORT}/docs`);
});
