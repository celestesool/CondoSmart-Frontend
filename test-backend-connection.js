/**
 * Script de prueba de conexión con el backend
 * 
 * Este script verifica que el frontend pueda conectarse correctamente
 * con el backend desplegado en Render.
 */

const axios = require('axios');

const BACKEND_URL = 'https://condosmart-backend.onrender.com';

async function testBackendConnection() {
    console.log('🔍 Probando conexión con el backend...\n');
    console.log(`📡 URL del backend: ${BACKEND_URL}\n`);

    // Test 1: Verificar que el servidor responde
    console.log('Test 1: Verificando servidor...');
    try {
        const response = await axios.get(`${BACKEND_URL}/api/v1/health`, {
            timeout: 15000
        });
        console.log('✅ Servidor respondió:', response.status);
        console.log('   Datos:', response.data);
    } catch (error) {
        if (error.response) {
            console.log(`⚠️  Servidor respondió con código: ${error.response.status}`);
            console.log('   Probando otros endpoints...\n');
        } else if (error.code === 'ECONNABORTED') {
            console.log('⏱️  Timeout - El servidor puede estar iniciándose (Render free tier)');
            console.log('   Esperando 30 segundos y reintentando...\n');
            await new Promise(resolve => setTimeout(resolve, 30000));
            return testBackendConnection();
        } else {
            console.log('❌ Error de conexión:', error.message);
        }
    }

    // Test 2: Probar endpoint de autenticación
    console.log('\nTest 2: Verificando endpoint de login...');
    try {
        const response = await axios.post(`${BACKEND_URL}/api/v1/auth/login`, {
            email: 'test@test.com',
            password: 'test123'
        }, {
            timeout: 15000,
            validateStatus: () => true // Aceptar cualquier código de estado
        });
        console.log(`✅ Endpoint de login responde: ${response.status}`);
        if (response.status === 401 || response.status === 400) {
            console.log('   ✅ Endpoint funcional (credenciales incorrectas esperadas)');
        }
    } catch (error) {
        console.log('⚠️  Error al probar login:', error.message);
    }

    // Test 3: Listar endpoints disponibles
    console.log('\nTest 3: Probando endpoints comunes...');
    const endpoints = [
        '/api/v1',
        '/api/v1/users',
        '/api/v1/auth',
        '/api/v1/docs',
        '/health',
        '/api/health'
    ];

    for (const endpoint of endpoints) {
        try {
            const response = await axios.get(`${BACKEND_URL}${endpoint}`, {
                timeout: 5000,
                validateStatus: () => true
            });
            console.log(`   ${endpoint.padEnd(20)} → ${response.status}`);
        } catch (error) {
            console.log(`   ${endpoint.padEnd(20)} → Error: ${error.code || error.message}`);
        }
    }

    console.log('\n' + '='.repeat(60));
    console.log('📋 RESUMEN:');
    console.log('='.repeat(60));
    console.log(`Backend URL: ${BACKEND_URL}`);
    console.log(`Frontend configurado para usar: ${BACKEND_URL}/api/v1`);
    console.log('\n💡 Próximos pasos:');
    console.log('   1. Verifica que el backend esté corriendo en Render');
    console.log('   2. Revisa los logs del backend para ver errores');
    console.log('   3. Asegúrate de que CORS esté configurado correctamente');
    console.log('   4. Inicia el frontend con: npm start');
    console.log('='.repeat(60));
}

// Ejecutar el test
testBackendConnection().catch(error => {
    console.error('\n❌ Error fatal:', error.message);
    process.exit(1);
});
