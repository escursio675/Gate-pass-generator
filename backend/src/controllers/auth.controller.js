import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

/**
 * @route POST /api/auth/login
 */
export const loginUser = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Missing credentials' });
  }

  const user = await User.findOne({ username });

  if (user && (await user.matchPassword(password))) {
    res.status(200).json({
      token: generateToken(user._id),
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } else {
    res.status(401).json({ message: 'Invalid username or password' });
  }
};

/**
 * @route POST /api/auth/create-intern
 * @access L&DC only
 */
export const createIntern = async (req, res) => {
  const { username, password, email, name } = req.body;

  if (!username || !password || !name) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const userExists = await User.findOne({ username });
  if (userExists) {
    return res.status(400).json({ message: 'Username already exists' });
  }

  const intern = await User.create({
    username,
    password,
    name,
    email,
    role: 'intern',
    createdBy: req.user._id,
  });

  res.status(201).json({
    message: 'Intern created successfully',
    intern: {
      id: intern._id,
      username: intern.username,
    },
  });
};