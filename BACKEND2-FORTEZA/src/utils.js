import bcrypt from 'bcrypt';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Hashear password
export const createHash = password =>
  bcrypt.hashSync(password, bcrypt.genSaltSync(10));

// Comparar password
export const isValidPassword = (user, password) =>
  bcrypt.compareSync(password, user.password);

// __dirname (para ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default __dirname;
