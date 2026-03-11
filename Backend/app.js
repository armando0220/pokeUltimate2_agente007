import express, { json } from 'express';
import gameRouter from './routes/gameRoutes.js';
import cors from 'cors';

import http from 'http';
import { Server as SocketIOServer } from 'socket.io';

import { init as initSocketIo } from './socketIo.js';

//IP MILA
//const SERVER_IP = 'http://192.168.68.127:3000';
//IP TACHO
//const SERVER_IP = 'http://192.168.68.115:3000';
//Mudblood
//const SERVER_IP = 'http://192.168.1.146:3000';
//Tachomodem
const SERVER_IP = 'http://192.168.0.2:3000';



const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
    cors: {
        origin: ['http://localhost:3000', SERVER_IP], // Permite conexiones WebSocket desde estos orígenes
        methods: ['GET', 'POST'],
        credentials: true
    }
});

initSocketIo(io); // Aquí inicializas Socket.io con la instancia 'io'

// Habilita CORS para todas las solicitudes
app.use(cors({
    origin: ['http://localhost:3000', SERVER_IP], // Permite solicitudes desde estos orígenes
    methods: ['GET', 'POST'],
    credentials: true // Si necesitas enviar cookies o headers de autorización
}));

// Middleware para parsear JSON
app.use(express.json());

// Usar las rutas del juego
app.use(gameRouter);


io.on('connection', (socket) => {
    console.log('Un usuario se ha conectado');

    socket.on('emitBattleState', (battleState) => {
        io.emit('battleStateUpdated', battleState);
    });

    socket.on('disconnect', () => {
        console.log('Un usuario se ha desconectado');
    });
});


const PORT = 3001;  // Asegúrate de usar un puerto que no entre en conflicto con tu frontend
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
