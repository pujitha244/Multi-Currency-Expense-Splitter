import Group from '../models/Group.js';
import User from '../models/User.js';
import Invite from '../models/Invite.js';
import sendEmail from '../utils/sendEmail.js';
import crypto from 'crypto';

// @desc    Create a new group
// @route   POST /api/groups
// @access  Private
export const createGroup = async (req, res) => {
  try {
    const { name, description, baseCurrency } = req.body;
    
    const group = await Group.create({
      name,
      description,
      baseCurrency: baseCurrency || 'USD',
      members: [req.user.id] // Admin is added automatically
    });

    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user groups
// @route   GET /api/groups
// @access  Private
export const getGroups = async (req, res) => {
  try {
    const groups = await Group.find({ members: req.user.id }).populate('members', 'name email');
    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add member directly to group
// @route   POST /api/groups/:id/members
// @access  Private
export const addMember = async (req, res) => {
  try {
    const { name, email, groupId: bodyGroupId } = req.body;
    const groupId = req.params.id || bodyGroupId;

    if (!groupId) {
        return res.status(400).json({ message: 'Group ID is required' });
    }

    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    let user = await User.findOne({ email });

    // If user doesn't exist, create a placeholder account
    if (!user) {
      const tempPassword = crypto.randomBytes(8).toString('hex');
      user = await User.create({
        name,
        email,
        password: tempPassword, // They can reset this later or use forgot password
      });
      console.log(`Created new user for ${email} with temp password: ${tempPassword}`);
    }

    // Check if user already in group
    if (group.members.some(m => m.toString() === user._id.toString())) {
      return res.status(400).json({ message: 'User is already a member of this group' });
    }

    // Add to group
    group.members.push(user._id);
    await group.save();

    // Send simple email notification
    const subject = `Added to Expense Splitter Group`;
    const message = `Hello,
    
You have been added to the group "${group.name}" in Expense Splitter.

Thank you.`;

    await sendEmail(email, subject, message);

    // Return the updated member list populated
    const updatedGroup = await Group.findById(groupId).populate('members', 'name email');
    res.json(updatedGroup);
  } catch (error) {
    console.error('Error adding member:', error);
    res.status(500).json({ message: error.message });
  }
};

export const updateGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    group.name = req.body.name || group.name;
    group.description = req.body.description || group.description;
    group.baseCurrency = req.body.baseCurrency || group.baseCurrency;

    const updatedGroup = await group.save();
    res.json(updatedGroup);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    await group.deleteOne();
    res.json({ message: 'Group deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const removeMember = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    group.members = group.members.filter(m => m.toString() !== req.body.userId);
    await group.save();
    res.json({ message: 'Member removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
