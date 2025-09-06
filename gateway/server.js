import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';
import { createProxyMiddleware } from 'http-proxy-middleware';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(helmet());

// Security: Rate Limiting (skip /health and /docs)
const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10); // default 1 minute
const max = parseInt(process.env.RATE_LIMIT_MAX || '100', 10); // default 100 reqs per window per IP
const limiter = rateLimit({ windowMs, max, standardHeaders: true, legacyHeaders: false });
const isPublicPath = (path) => path.startsWith('/health') || path.startsWith('/docs');
app.use((req, res, next) => {
  if (isPublicPath(req.path)) return next();
  return limiter(req, res, next);
});

// Security: API Key auth for all non-public paths
app.use((req, res, next) => {
  if (isPublicPath(req.path) || req.method === 'OPTIONS') return next();
  const configuredKey = process.env.API_KEY;
  if (!configuredKey) {
    return res.status(500).json({ error: 'Gateway misconfigured: API_KEY not set' });
  }
  const providedKey = req.get('x-api-key');
  if (providedKey !== configuredKey) {
    return res.status(401).json({ error: 'Unauthorized: missing or invalid x-api-key' });
  }
  return next();
});

// Swagger Setup
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Vidyaaz API Gateway',
    version: '1.0.0',
    description: 'Gateway for Vidyaaz microservices. Proxies requests to internal services.',
  },
  servers: [
    { url: `http://localhost:${PORT}`, description: 'Local Gateway' },
    { url: `https://api.vidyaaz.com`, description: 'Production Gateway' },
  ],
  components: {
    securitySchemes: {
      apiKeyAuth: {
        type: 'apiKey',
        in: 'header',
        name: 'x-api-key',
        description: 'API key required for non-public endpoints'
      }
    }
  },
  security: [
    { apiKeyAuth: [] }
  ],
  paths: {
    '/health': {
      get: {
        summary: 'Gateway health check',
        responses: { '200': { description: 'OK' } }
      }
    },
    '/courses/*': {
      get: { summary: 'Proxy to Courses service', responses: { '200': { description: 'OK' } } },
      post: { summary: 'Proxy to Courses service', responses: { '200': { description: 'OK' } } },
      put: { summary: 'Proxy to Courses service', responses: { '200': { description: 'OK' } } },
      delete: { summary: 'Proxy to Courses service', responses: { '200': { description: 'OK' } } }
    },
    '/students/*': {
      get: { summary: 'Proxy to Students service', responses: { '200': { description: 'OK' } } },
      post: { summary: 'Proxy to Students service', responses: { '200': { description: 'OK' } } },
      put: { summary: 'Proxy to Students service', responses: { '200': { description: 'OK' } } },
      delete: { summary: 'Proxy to Students service', responses: { '200': { description: 'OK' } } }
    },
    '/batch/*': {
      get: { summary: 'Proxy to Batch service', responses: { '200': { description: 'OK' } } },
      post: { summary: 'Proxy to Batch service', responses: { '200': { description: 'OK' } } },
      put: { summary: 'Proxy to Batch service', responses: { '200': { description: 'OK' } } },
      delete: { summary: 'Proxy to Batch service', responses: { '200': { description: 'OK' } } }
    },
    '/finance/*': {
      get: { summary: 'Proxy to Finance service', responses: { '200': { description: 'OK' } } },
      post: { summary: 'Proxy to Finance service', responses: { '200': { description: 'OK' } } },
      put: { summary: 'Proxy to Finance service', responses: { '200': { description: 'OK' } } },
      delete: { summary: 'Proxy to Finance service', responses: { '200': { description: 'OK' } } }
    },
    '/hrms/*': {
      get: { summary: 'Proxy to HRMS service', responses: { '200': { description: 'OK' } } },
      post: { summary: 'Proxy to HRMS service', responses: { '200': { description: 'OK' } } },
      put: { summary: 'Proxy to HRMS service', responses: { '200': { description: 'OK' } } },
      delete: { summary: 'Proxy to HRMS service', responses: { '200': { description: 'OK' } } }
    },
    '/mailer/*': {
      get: { summary: 'Proxy to Mailer service', responses: { '200': { description: 'OK' } } },
      post: { summary: 'Proxy to Mailer service', responses: { '200': { description: 'OK' } } },
      put: { summary: 'Proxy to Mailer service', responses: { '200': { description: 'OK' } } },
      delete: { summary: 'Proxy to Mailer service', responses: { '200': { description: 'OK' } } }
    },
    '/meet/*': {
      get: { summary: 'Proxy to Meet service', responses: { '200': { description: 'OK' } } },
      post: { summary: 'Proxy to Meet service', responses: { '200': { description: 'OK' } } },
      put: { summary: 'Proxy to Meet service', responses: { '200': { description: 'OK' } } },
      delete: { summary: 'Proxy to Meet service', responses: { '200': { description: 'OK' } } }
    },
    '/orders/*': {
      get: { summary: 'Proxy to Orders service', responses: { '200': { description: 'OK' } } },
      post: { summary: 'Proxy to Orders service', responses: { '200': { description: 'OK' } } },
      put: { summary: 'Proxy to Orders service', responses: { '200': { description: 'OK' } } },
      delete: { summary: 'Proxy to Orders service', responses: { '200': { description: 'OK' } } }
    },
    '/security/*': {
      get: { summary: 'Proxy to Security service', responses: { '200': { description: 'OK' } } },
      post: { summary: 'Proxy to Security service', responses: { '200': { description: 'OK' } } },
      put: { summary: 'Proxy to Security service', responses: { '200': { description: 'OK' } } },
      delete: { summary: 'Proxy to Security service', responses: { '200': { description: 'OK' } } }
    }
  }
};

const swaggerSpec = swaggerJSDoc({
  definition: swaggerDefinition,
  apis: []
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'gateway' }));

// Proxy rules
const proxyOptions = (target) => ({
  target,
  changeOrigin: true,
  xfwd: true,
  pathRewrite: {
    '^/courses': '',
    '^/students': '',
    '^/batch': '',
    '^/finance': '',
    '^/hrms': '',
    '^/mailer': '',
    '^/meet': '',
    '^/orders': '',
    '^/security': ''
  },
  onError(err, req, res) {
    console.error('Proxy error:', err.message);
    res.status(502).json({ error: 'Bad Gateway', details: err.message });
  }
});

app.use('/courses', createProxyMiddleware(proxyOptions('http://courses:5001')));
app.use('/students', createProxyMiddleware(proxyOptions('http://students:5002')));
app.use('/batch', createProxyMiddleware(proxyOptions('http://batch:5003')));
app.use('/finance', createProxyMiddleware(proxyOptions('http://finance:5004')));
app.use('/hrms', createProxyMiddleware(proxyOptions('http://hrms:5005')));
app.use('/mailer', createProxyMiddleware(proxyOptions('http://mailer:5006')));
app.use('/meet', createProxyMiddleware(proxyOptions('http://meet:5007')));
app.use('/orders', createProxyMiddleware(proxyOptions('http://orders:5008')));
app.use('/security', createProxyMiddleware(proxyOptions('http://security:5009')));

app.listen(PORT, () => {
  console.log(`Gateway running on port ${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/docs`);
  console.log('Proxy routes: /courses -> courses:5001, /students -> students:5002, /batch -> batch:5003, /finance -> finance:5004, /hrms -> hrms:5005, /mailer -> mailer:5006, /meet -> meet:5007, /orders -> orders:5008, /security -> security:5009');
});
