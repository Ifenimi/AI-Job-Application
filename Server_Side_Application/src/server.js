// src/server.js
import app from './app.js';
import { port } from './config/index.js';
import './cron/jobFetcherCron.js'; // import only to run it

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});