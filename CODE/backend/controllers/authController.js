import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Invite from '../models/Invite.js';
import Group from '../models/Group.js';
import sendEmail from '../utils/sendEmail.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
    expiresIn: '30d',
  });
};

export const registerUser = async (req, res) => {
  const { name, email, password, inviteToken } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      // Check for invite token and process it
      if (inviteToken) {
        const invite = await Invite.findOne({ token: inviteToken });
        if (invite) {
          const group = await Group.findById(invite.groupId);
          if (group && !group.members.some(m => m.toString() === user._id.toString())) {
            group.members.push(user._id);
            await group.save();
          }
          await Invite.deleteOne({ _id: invite._id });
        }
      }

      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        token: generateToken(user.id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      // Check for invite token and process it
      const { inviteToken } = req.body;
      if (inviteToken) {
        const invite = await Invite.findOne({ token: inviteToken });
        if (invite) {
          const group = await Group.findById(invite.groupId);
          if (group && !group.members.some(m => m.toString() === user._id.toString())) {
            group.members.push(user._id);
            await group.save();
          }
          await Invite.deleteOne({ _id: invite._id });
        }
      }

      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        token: generateToken(user.id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name || user.name;
      user.phone = req.body.phone !== undefined ? req.body.phone : user.phone;
      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        token: generateToken(updatedUser._id),
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendTestEmail = async (req, res) => {
  try {
    const success = await sendEmail(req.user.email, 'Test Email', 'This is a test email from Multi-Currency Expense Splitter.');
    if (success) {
      res.json({ message: 'Test email sent successfully!' });
    } else {
      res.status(500).json({ message: 'Failed to send test email.' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
