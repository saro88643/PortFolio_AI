const mongoose = require('mongoose');
const env = require('./environment');
const logger = require('../utils/logger');

// Mongoose Connection States: 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
const getMongooseStateName = (stateCode) => {
  switch (stateCode) {
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    case 3:
      return 'disconnecting';
    case 0:
    default:
      return 'disconnected';
  }
};

/**
 * Connects to MongoDB using Mongoose with event handlers and connection reuse.
 */
const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    logger.info('MongoDB connection already established.');
    return mongoose.connection;
  }

  if (!env.MONGODB_URI) {
    const errorMsg = 'MONGODB_URI is not defined in environment configuration.';
    logger.error(errorMsg);
    throw new Error(errorMsg);
  }

  try {
    // Setup Mongoose Connection Event Listeners
    mongoose.connection.on('connected', () => {
      logger.info('Mongoose event: Connection established successfully.');
    });

    mongoose.connection.on('error', (err) => {
      logger.error(`Mongoose event error: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('Mongoose event: Connection lost/disconnected.');
    });

    mongoose.connection.on('reconnected', () => {
      logger.info('Mongoose event: Connection re-established.');
    });

    // Establish Mongoose Connection
    const conn = await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    logger.info(`MongoDB Connected: Host=${conn.connection.host}, Database=${conn.connection.name}`);
    return conn.connection;
  } catch (error) {
    logger.error(`Failed to connect to MongoDB: ${error.message}`);
    throw error;
  }
};

/**
 * Safely disconnects Mongoose connection during process shutdown.
 */
const disconnectDB = async () => {
  if (mongoose.connection.readyState === 0) {
    return;
  }

  try {
    await mongoose.disconnect();
    logger.info('MongoDB disconnected gracefully via Mongoose.');
  } catch (error) {
    logger.error(`Error disconnecting MongoDB: ${error.message}`);
  }
};

/**
 * Checks current MongoDB connection readiness.
 * Returns { isReady: boolean, state: string, host: string }
 */
const checkDatabaseReadiness = () => {
  const readyState = mongoose.connection.readyState;
  const stateName = getMongooseStateName(readyState);

  return {
    isReady: readyState === 1,
    state: stateName,
    readyStateCode: readyState,
    databaseName: mongoose.connection.name || 'profolio_ai',
  };
};

module.exports = {
  connectDB,
  disconnectDB,
  checkDatabaseReadiness,
};
