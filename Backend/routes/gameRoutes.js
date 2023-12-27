import { Router } from 'express';
const router = Router();
import { nextTurn,startGame} from '../controllers/gameController.js';
import { addPokemonToPlayer, removePokemonToPlayer, addCoins,removeCoins,badgeWon,addPoints,changePosition } from '../controllers/playerController.js';

// Ruta para crear un nuevo juego
//router.post('/game', createGame);
router.post('/next-turn', nextTurn);
router.post('/start-game', startGame);
router.post('/add-pokemon', addPokemonToPlayer);
router.post('/remove-pokemon', removePokemonToPlayer);
router.post('/add-coins', addCoins);
router.post('/remove-coins', removeCoins);
router.post('/badge-won', badgeWon);
router.post('/add-points', addPoints);
router.post('/change-position', changePosition);





export default router;
