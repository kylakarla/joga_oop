import bcrypt from 'bcrypt';
import UserModel from '../models/user.js';

const userModel = new UserModel();

class UserController {
  async register(req, res) {
    try {
      const { username, email, password } = req.body;

      // Kontroll: kas username juba olemas
      const existingUser = await userModel.findByUsername(username);
      if (existingUser) {
        return res.status(400).json({ error: 'Username already exists' });
      }

      // Kontroll: parooli pikkus
      if (!password || password.length < 8) {
        return res.status(400).json({ error: 'Password must be at least 8 characters long' });
      }

      // (Valikuline) Kontroll: keerukus (suur, väike, number, erimärk)
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
      if (!passwordRegex.test(password)) {
        return res.status(400).json({
          error: 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character',
        });
      }

      // Krüpteerime parooli
      const cryptPassword = await bcrypt.hash(password, 10);

      // Lisame andmebaasi
      const registeredId = await userModel.create({
        username,
        email,
        password: cryptPassword,
        role: 'user',
      });

      if (registeredId) {
        const userData = await userModel.findById(registeredId);
        req.session.user = {
          username: userData.username,
          user_id: userData.id,
          role: userData.role,
        };
        return res.json({ message: 'Registration successful', user: req.session.user });
      } else {
        return res.status(500).json({ error: 'User not created' });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Registration failed' });
    }
  }
  async login(req, res) {
    try {
      const { username, password } = req.body;

      // Kontroll: kas kasutaja üldse olemas
      const user = await userModel.findByUsername(username);
      if (!user) {
        return res.status(400).json({ error: 'User not found' });
      }

      // Kontroll: kas parool klapib
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid password' });
      }

      // Sessioon
      req.session.user = {
        user_id: user.id,
        username: user.username,
        role: user.role,
      };

      return res.json({
        message: 'Login successful',
        user: req.session.user,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Login failed' });
    }
  }
}

export default new UserController();
