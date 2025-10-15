import fetch from 'node-fetch';
const token = process.env.PRIMUS_INTERNAL_TOKEN || '';
const url = 'http://localhost:3000/api/cron/score';
fetch(url, { headers: { authorization: `Bearer ${token}` }})
  .then(r => r.text()).then(console.log).catch(console.error);
