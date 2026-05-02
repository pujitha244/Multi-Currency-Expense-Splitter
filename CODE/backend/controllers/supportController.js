import Ticket from '../models/Ticket.js';
import sendEmail from '../utils/sendEmail.js';

export const createTicket = async (req, res) => {
  try {
    const { subject, message } = req.body;
    
    const ticket = await Ticket.create({
      userId: req.user._id,
      name: req.user.name,
      email: req.user.email,
      subject,
      message
    });

    // Send email to admin
    const emailSubject = `New Support Ticket: ${subject}`;
    const emailBody = `
      New support request received:
      
      User: ${req.user.name} (${req.user.email})
      Subject: ${subject}
      Message: ${message}
      
      Ticket ID: ${ticket._id}
    `;

    await sendEmail(process.env.EMAIL_USER, emailSubject, emailBody);

    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
