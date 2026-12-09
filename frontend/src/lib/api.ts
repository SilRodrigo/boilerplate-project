// Relative by default: in dev the Vite proxy forwards /api to the backend (see vite.config.ts)
// Follows the app base, so it also works under a sub-path (VITE_BASE=/app/ → /app/api/v1)
export const API_BASE_URL = import.meta.env.VITE_API_URL || `${import.meta.env.BASE_URL}api/v1`;
