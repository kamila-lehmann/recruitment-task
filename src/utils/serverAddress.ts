const PROD_ENV = import.meta.env.PROD;

export const serverAddress = `http://localhost:${PROD_ENV ? "4173" : "5173"}`;
