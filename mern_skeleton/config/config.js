import "dotenv/config";
import { randomBytes } from 'crypto';

const env = process.env.NODE_ENV || 'development';
const jwtSecret =
  process.env.JWT_SECRET ||
  (env === 'development' ? randomBytes(64).toString('hex') : undefined);

if (!jwtSecret) {
  throw new Error('JWT_SECRET must be set outside development');
}
if (env !== 'development' && jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must be at least 32 characters outside development');
}

const clientOrigins = (
  process.env.CLIENT_ORIGIN ||
  (env === 'development' ? 'http://localhost:5173' : '')
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const mongoUri = process.env.MONGODB_URI ||
  (env === 'development'
    ? process.env.MONGO_HOST ||
      'mongodb://' + (process.env.IP || 'localhost') + ':' +
      (process.env.MONGO_PORT || '27017') +
      '/mernproject'
    : undefined);

if (!mongoUri) {
  throw new Error('MONGODB_URI must be set outside development');
}

const config = {
  env,
  port: Number(process.env.PORT || 5000),
  jwtSecret,
  clientOrigins,
  mongoUri
};

export default config;
