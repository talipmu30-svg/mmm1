import express from 'express';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

// NOTE: This is a scaffold. Replace TODO blocks with Fabric SDK connection code.

app.post('/records/submit', async (req, res) => {
  const { pdcName, key, refJson } = req.body;
  // TODO: connect to Fabric network, submit 'submitRecord' transaction
  return res.json({ status: 'submitted', pdcName, key });
});

app.post('/consent/grant', async (req, res) => {
  const { pdcName, key, scope } = req.body;
  // TODO: Fabric invoke grantConsent
  return res.json({ status: 'ok', scopes: [scope] });
});

app.post('/records/verify', async (req, res) => {
  const { pdcName, key, sha256 } = req.body;
  // TODO: Fabric query verifyHash
  return res.json({ verified: true });
});

app.listen(3000, () => console.log('API Gateway running on :3000'));
