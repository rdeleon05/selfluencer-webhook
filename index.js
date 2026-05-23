const express = require('express');
const app = express();
app.use(express.json());

const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'selfluencer2026';

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('Webhook verified ✓');
    res.status(200).send(challenge);
  } else {
    res.status(403).send('Forbidden');
  }
});

app.post('/webhook', (req, res) => {
  const body = req.body;
  console.log('Event received:', JSON.stringify(body, null, 2));

  const entries = body.entry || [];
  for (const entry of entries) {
    for (const change of entry.changes || []) {
      if (change.field === 'mentions') {
        console.log(`@selfluencer.io mentioned! Media: ${change.value.media_id}`);
      }
    }
  }
  res.status(200).send('EVENT_RECEIVED');
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Selfluencer webhook running');
});
