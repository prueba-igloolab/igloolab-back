import 'dotenv/config';

const requireVar = (key: string) => {
  const v = process.env[key];
  if (!v) throw new Error(`Falta la variable de entorno ${key}`);
  return v;
};

export const env = {
  port: Number(process.env.PORT ?? 3000),

  db: {
    host: requireVar('DB_HOST'),
    port: Number(requireVar('DB_PORT')),
    user: requireVar('DB_USER'),
    pass: requireVar('DB_PASS'),
    name: requireVar('DB_NAME'),
  },

  corsOrigin: process.env.CORS_ORIGIN ?? '*',
};
