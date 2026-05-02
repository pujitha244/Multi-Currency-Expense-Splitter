import Invite from '../models/Invite.js';
import Group from '../models/Group.js';
import User from '../models/User.js';
import sendEmail from '../utils/sendEmail.js';
import crypto from 'crypto';

// @desc    Send an invite via Email
// @route   POST /api/invite
// @access  Private
export const sendInvite = async (req, res) => {
  const { email, groupId } = req.body;

  if (!email || !groupId) {
    return res.status(400).json({ message: 'Email and group ID are required' });
  }

  try {
    console.log(`--- Sending invite to ${email} for group ${groupId} ---`);
    const group = await Group.findById(groupId);
    if (!group) {
      console.log('Error: Group not found');
      return res.status(404).json({ message: 'Group not found' });
    }

    // Check if user already in group
    const existingUser = await User.findOne({ email });
    if (existingUser && group.members.some(m => m.toString() === existingUser._id.toString())) {
      console.log('Error: User already in group');
      return res.status(400).json({ message: 'User is already a member of this group' });
    }

    const token = crypto.randomBytes(20).toString('hex');
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    console.log('Creating invite record in DB...');
    await Invite.create({
      email,
      groupId,
      token,
      expiresAt
    });

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    // Updated Link Format: /invite?groupId=ID&token=TOKEN
    const inviteLink = `${frontendUrl}/invite?groupId=${groupId}&token=${token}`;
    
    const subject = "You're invited to Expense Splitter";
    const message = `Hello! You have been invited to join the expense group "${group.name}" on Multi-Currency Expense Splitter. 
    
Click the link below to view and join the group:
${inviteLink}

If you don't have an account, you can register and join automatically.`;

    console.log('Attempting to send email...');
    const result = await sendEmail(email, subject, message);

    if (result.success) {
      console.log('Invite sent successfully!');
      res.json({ message: 'Invitation sent successfully via Email' });
    } else {
      console.error('Email failed:', result.error);
      res.status(500).json({ message: `Email failed: ${result.error}` });
    }
  } catch (error) {
    console.error('--- SEND INVITE CRASHED ---');
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Validate invite token
// @route   GET /api/invite/validate
// @access  Public
export const validateInvite = async (req, res) => {
  const { token } = req.query;

  try {
    const invite = await Invite.findOne({ token }).populate('groupId', 'name description');
    if (!invite) {
      return res.status(404).json({ message: 'Invalid or expired invite link' });
    }

    res.json({
      groupName: invite.groupId.name,
      description: invite.groupId.description,
      email: invite.email
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Join group via token
// @route   POST /api/invite/join
// @access  Private
export const joinGroup = async (req, res) => {
  const { token, groupId } = req.body;

  try {
    const invite = await Invite.findOne({ token });
    if (!invite || invite.groupId.toString() !== groupId) {
      return res.status(404).json({ message: 'Invalid or expired invite token' });
    }

    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Group no longer exists' });
    }

    // Check if user already in group
    if (!group.members.some(m => m.toString() === req.user._id.toString())) {
      group.members.push(req.user._id);
      await group.save();
    } else {
        return res.status(400).json({ message: 'You are already a member of this group' });
    }

    await Invite.deleteOne({ _id: invite._id });

    res.json({ message: 'Successfully joined the group', groupId: group._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
