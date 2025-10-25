cat > init.sql << 'EOF'
-- Script de inicialización de la base de datos
CREATE TABLE IF NOT EXISTS estudiantes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    expediente VARCHAR(50) NOT NULL,
    codigo_estudiantil VARCHAR(50) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar datos iniciales si no existen
INSERT INTO estudiantes (nombre, expediente, codigo_estudiantil) 
SELECT 'Jesus Amaya', '26118', 'AG22I04002'
WHERE NOT EXISTS (SELECT 1 FROM estudiantes WHERE nombre = 'Jesus Amaya');

INSERT INTO estudiantes (nombre, expediente, codigo_estudiantil) 
SELECT 'Estudiante Prueba 1', 'EXP001', 'COD001'
WHERE NOT EXISTS (SELECT 1 FROM estudiantes WHERE expediente = 'EXP001');

INSERT INTO estudiantes (nombre, expediente, codigo_estudiantil) 
SELECT 'Estudiante Prueba 2', 'EXP002', 'COD002'
WHERE NOT EXISTS (SELECT 1 FROM estudiantes WHERE expediente = 'EXP002');

