require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const port = process.env.PORT || 5000;

async function startServer() {
  await connectDB(process.env.MONGODB_URI);

  app.listen(port, () => {
    console.log(`[server] AgentHire AI backend running on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error('[server] Failed to start', error);
  process.exit(1);
});
