import { Router } from 'express';
const router = Router();
import { nextTurn,startGame,getAllPlayers} from '../controllers/gameController.js';
import { addPokemonToPlayer } from '../controllers/playerController.js';

// Ruta para crear un nuevo juego
//router.post('/game', createGame);
router.post('/next-turn', nextTurn);
router.post('/start-game', startGame);
router.post('/add-pokemon', addPokemonToPlayer);
router.get('/getAllPlayers', getAllPlayers);

// Puedes añadir más rutas para otras acciones relacionadas con el juego
// router.get('/game/:id', gameController.getGame);
// router.put('/game/:id', gameController.updateGame);
// ...etc.

export default router;
