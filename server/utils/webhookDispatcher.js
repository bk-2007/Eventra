const Webhook = require('../models/Webhook');

/**
 * Dispatcher to trigger webhooks asynchronously (fire-and-forget style)
 * @param {string} eventType - The event name ('event.created', 'registration.created', 'attendance.updated')
 * @param {object} payload - The event payload data
 */
const triggerWebhooks = async (eventType, payload) => {
  try {
    // Retrieve all active webhooks subscribed to this event type
    const webhooks = await Webhook.find({ isActive: true, eventTypes: eventType });
    
    if (webhooks.length === 0) {
      return;
    }

    console.log(`[Webhooks] Triggered event "${eventType}". Dispatching to ${webhooks.length} subscriber(s).`);

    const dispatches = webhooks.map(async (webhook) => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 second timeout

      try {
        const response = await fetch(webhook.url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'Eventra-Webhook-Dispatcher/1.0',
          },
          body: JSON.stringify({
            event: eventType,
            timestamp: new Date().toISOString(),
            data: payload
          }),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          console.log(`[Webhooks] [Success] Delivered ${eventType} to "${webhook.name}" (${webhook.url}). Status: ${response.status}`);
        } else {
          console.warn(`[Webhooks] [Warning] Delivery of ${eventType} to "${webhook.name}" (${webhook.url}) returned status: ${response.status}`);
        }
      } catch (err) {
        clearTimeout(timeoutId);
        console.error(`[Webhooks] [Error] Failed delivering ${eventType} to "${webhook.name}" (${webhook.url}):`, err.message);
      }
    });

    // Run all dispatches in the background without awaiting them to avoid blocking client requests
    Promise.all(dispatches);

  } catch (err) {
    console.error(`[Webhooks] Error dispatching event "${eventType}":`, err);
  }
};

module.exports = { triggerWebhooks };
