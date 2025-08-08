const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to generate a LinkedIn post
app.post('/api/generate-post', async (req, res) => {
  try {
    // The n8n webhook URL should be stored in an environment variable for security
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL || 'YOUR_N8N_WEBHOOK_URL_HERE';

    if (n8nWebhookUrl === 'YOUR_N8N_WEBHOOK_URL_HERE') {
      console.warn('N8N_WEBHOOK_URL is not set. Please set it as an environment variable.');
      // For demonstration purposes, we'll just log the data and send a success response.
      console.log('Received data:', req.body);
      return res.status(200).json({ success: true, message: 'Data received, but n8n webhook is not configured.' });
    }

    const response = await axios.post(n8nWebhookUrl, req.body);
    res.status(200).json(response.data);
  } catch (error) {
    console.error('Error forwarding request to n8n:', error.message);
    res.status(500).json({ success: false, message: 'Failed to forward request to n8n.' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
