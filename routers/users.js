import express from 'express';
const router = express.Router();
import  userController from '../controllers/user.js';

// Näide: kõik kasutajad
router.post('/users/register', (req, res) => userController.register(req, res));
// Lisa vajadusel teised route'id...
// Login
router.post('/users/login', (req, res) => userController.login(req, res));
export default router;