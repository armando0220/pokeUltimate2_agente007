import { io } from 'socket.io-client';
import SERVER_IP from './config.js';

const socket = io(SERVER_IP);

export default socket;
