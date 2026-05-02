import mongoose from 'mongoose';

const inviteSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Group',
    },
    token: {
      type: String,
      required: true,
      unique: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      expires: 0 // Automatically delete document when expiresAt is reached
    }
  },
  {
    timestamps: true,
  }
);

const Invite = mongoose.model('Invite', inviteSchema);
export default Invite;
