const mongoose = require('mongoose');

const WebhookSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name for this integration'],
      trim: true,
    },
    url: {
      type: String,
      required: [true, 'Please provide a webhook URL'],
      trim: true,
    },
    eventTypes: {
      type: [String],
      enum: ['event.created', 'registration.created', 'attendance.updated', 'forgot.password'],
      default: ['event.created', 'registration.created', 'attendance.updated', 'forgot.password'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Webhook', WebhookSchema);
