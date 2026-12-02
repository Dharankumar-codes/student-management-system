import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';

const startServer = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB successfully.');

    app.listen(env.PORT, () => {
      console.log(
        `Server listening in ${env.NODE_ENV} mode on http://localhost:${env.PORT}`
      );
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
