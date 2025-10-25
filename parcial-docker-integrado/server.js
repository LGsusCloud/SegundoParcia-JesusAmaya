cat > server.js << 'EOF'
const express = require('express');
const { Client } = require('pg');
const app = express();
const port = 3000;

// Configuración de la base de datos
const dbConfig = {
  user: process.env.POSTGRES_USER || 'admin',
  host: process.env.POSTGRES_HOST || 'db',
  database: process.env.POSTGRES_DB || 'parcial_db',
  password: process.env.POSTGRES_PASSWORD || '12345',
  port: process.env.POSTGRES_PORT || 5432,
};

// Middleware para parsear JSON
app.use(express.json());

// Endpoint principal
app.get('/', async (req, res) => {
  try {
    const client = new Client(dbConfig);
    await client.connect();
    
    const result = await client.query('SELECT * FROM estudiantes WHERE nombre = $1', ['Jesus Amaya']);
    await client.end();

    if (result.rows.length > 0) {
      const estudiante = result.rows[0];
      res.json({
        nombre: estudiante.nombre,
        expediente: estudiante.expediente,
        codigo_estudiantil: estudiante.codigo_estudiantil,
        materia: 'Implantación de Sistemas',
        parcial: 'Segundo Parcial',
        conexion_db: 'EXITOSA'
      });
    } else {
      res.json({
        nombre: 'Jesus Amaya',
        expediente: '26118',
        codigo_estudiantil: 'AG22I04002',
        materia: 'Implantación de Sistemas',
        parcial: 'Segundo Parcial',
        conexion_db: 'NO_ENCONTRADO_EN_DB'
      });
    }
  } catch (error) {
    res.status(500).json({
      error: 'Error conectando a la base de datos',
      detalles: error.message,
      conexion_db: 'FALLIDA'
    });
  }
});

// Endpoint para listar todos los estudiantes
app.get('/estudiantes', async (req, res) => {
  try {
    const client = new Client(dbConfig);
    await client.connect();
    
    const result = await client.query('SELECT * FROM estudiantes');
    await client.end();

    res.json({
      total: result.rows.length,
      estudiantes: result.rows
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error obteniendo estudiantes',
      detalles: error.message
    });
  }
});

// Endpoint de health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'API Parcial Docker'
  });
});

// Health check extendido con BD
app.get('/health/db', async (req, res) => {
  try {
    const client = new Client(dbConfig);
    await client.connect();
    await client.query('SELECT 1');
    await client.end();
    
    res.json({ 
      status: 'OK', 
      database: 'CONNECTED',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({ 
      status: 'ERROR', 
      database: 'DISCONNECTED',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Iniciar servidor
app.listen(port, '0.0.0.0', () => {
  console.log(`Servidor corriendo en http://0.0.0.0:${port}`);
});
EOF
