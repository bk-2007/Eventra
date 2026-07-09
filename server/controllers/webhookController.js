const Webhook = require('../models/Webhook');

// Get all configured webhooks
exports.getWebhooks = async (req, res) => {
  try {
    const webhooks = await Webhook.find().sort({ createdAt: -1 });
    res.json(webhooks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new webhook subscription
exports.createWebhook = async (req, res) => {
  const { name, url, eventTypes, isActive } = req.body;
  try {
    if (!name || !url) {
      return res.status(400).json({ message: 'Name and URL are required' });
    }
    const webhook = await Webhook.create({ name, url, eventTypes, isActive });
    res.status(201).json(webhook);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update an existing webhook
exports.updateWebhook = async (req, res) => {
  const { name, url, eventTypes, isActive } = req.body;
  try {
    const webhook = await Webhook.findById(req.params.id);
    if (!webhook) {
      return res.status(404).json({ message: 'Webhook not found' });
    }
    webhook.name = name !== undefined ? name : webhook.name;
    webhook.url = url !== undefined ? url : webhook.url;
    webhook.eventTypes = eventTypes !== undefined ? eventTypes : webhook.eventTypes;
    webhook.isActive = isActive !== undefined ? isActive : webhook.isActive;

    const updated = await webhook.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a webhook subscription
exports.deleteWebhook = async (req, res) => {
  try {
    const webhook = await Webhook.findById(req.params.id);
    if (!webhook) {
      return res.status(404).json({ message: 'Webhook not found' });
    }
    await webhook.deleteOne();
    res.json({ message: 'Webhook deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Test a webhook endpoint with a dummy payload
exports.testWebhook = async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ message: 'Webhook URL is required' });
  }
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000); // 6 second timeout
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'User-Agent': 'Eventra-Webhook-Tester/1.0',
      },
      body: JSON.stringify({
        event: 'webhook.test',
        timestamp: new Date().toISOString(),
        data: {
          message: 'Hello from Eventra! This is a test webhook.',
          system: 'Eventra Workflow Automation Engine',
          version: '1.0.0'
        }
      }),
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    if (response.ok) {
      res.json({ message: `Webhook test succeeded! Destination returned status: ${response.status}` });
    } else {
      res.status(400).json({ message: `Webhook destination returned error status: ${response.status}` });
    }
  } catch (err) {
    res.status(500).json({ message: `Webhook delivery failed: ${err.message}` });
  }
};
