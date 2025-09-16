import bcrypt from 'bcrypt';
import UserModel from '../models/user.js';

const userModel = new UserModel();

class UserController {
  async register(req, res) {
    try {
      const cryptPassword = await bcrypt.hash(req.body.password, 10);

      const registeredId = await userModel.create({
        username: req.body.username,
        email: req.body.email,
        password: cryptPassword,
      });

      if (registeredId) {
        const userData = await userModel.findById(registeredId);
        req.session.user = {
          username: userData.username,
          user_id: userData.id,
        };
        res.json({ message: 'Registration successful', user: req.session.user });
      } else {
        res.status(500).json({ error: 'User not created' });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Registration failed' });
    }
  }
}

export default new UserController();
