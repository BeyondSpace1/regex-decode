const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fetch = require('node-fetch');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Verbose logging for all API requests
app.use('/api', (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  if (req.method === 'POST') {
    console.log('Body:', JSON.stringify({ ...req.body, userKey: req.body.userKey ? '***' : undefined }, null, 2));
  }
  next();
});

// Serve the main application file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Explicitly serve other static assets if they exist in the root (like icons)
// But avoid serving .env or server.js
const allowedStatics = ['favicon.ico', 'robots.txt'];
allowedStatics.forEach(file => {
  app.get(`/${file}`, (req, res) => {
    res.sendFile(path.join(__dirname, file), (err) => {
      if (err) res.status(404).end();
    });
  });
});

/**
 * Common handler for OpenRouter API requests
 */
async function handleOpenRouterRequest(req, res, defaultSystemPrompt = '') {
  const { messages, model, userKey, systemPrompt } = req.body;
  const apiKey = userKey || process.env.API_KEY;
  const apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
  const targetModel = model || process.env.DEFAULT_MODEL || 'openrouter/auto';

  if (!apiKey) {
    console.error('Error: No API Key provided.');
    return res.status(401).json({ error: 'No API Key provided. Please add your OpenRouter key in Settings.' });
  }

  // Prepare messages, ensuring system prompt is present if provided
  let finalMessages = messages;
  if (systemPrompt || defaultSystemPrompt) {
    const sysMsg = { role: 'system', content: systemPrompt || defaultSystemPrompt };
    // Check if system message already exists
    if (!messages.find(m => m.role === 'system')) {
      finalMessages = [sysMsg, ...messages];
    }
  }

  try {
    console.log(`Calling OpenRouter API with model: ${targetModel}`);
    
    // OpenRouter requires a valid Referer and Title
    const referer = req.get('referer') || `https://${req.get('host')}` || 'https://regex-decoded.vercel.app';
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': referer,
        'X-Title': 'RegexDecoded'
      },
      body: JSON.stringify({
        model: targetModel,
        messages: finalMessages,
      }),
    });

    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      console.warn('Received non-JSON response from OpenRouter:', text);
      data = { error: { message: text } };
    }

    if (!response.ok) {
      const errorDetail = data.error?.message || (typeof data.error === 'string' ? data.error : JSON.stringify(data.error)) || 'Unknown API Error';
      console.error(`OpenRouter API Error (${response.status}):`, errorDetail);
      return res.status(response.status).json({ 
        error: `API Error: ${errorDetail}`,
        debug: {
          status: response.status,
          model: targetModel,
          rawError: data
        }
      });
    }

    console.log('OpenRouter API Response Success');
    res.json(data);
  } catch (error) {
    console.error('Proxy Error (Caught):', error);
    res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
}

app.post('/api/explain', (req, res) => {
  handleOpenRouterRequest(req, res, "Explain this regex concisely in plain English.");
});

app.post('/api/roast', (req, res) => {
  handleOpenRouterRequest(req, res, "You are a sarcastic, elite 10x developer who brutally roasts the given regex pattern in 2 short sentences. After the roast, drop the act and provide a properly optimized/corrected version of the regex along with a brief explanation and 2 clear examples of what the corrected regex matches. Format the corrected regex and examples clearly.");
});

// Diagnostic route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    hasServerKey: !!process.env.API_KEY,
    env: process.env.NODE_ENV || 'development'
  });
});

// Serve index.html for any other requests (Catch-all)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
