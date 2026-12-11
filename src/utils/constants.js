// Set VITE_API_URL in a .env file to override (e.g. http://localhost:3000/api/v1)
export const base_url =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? "http://localhost:3000/api/v1"
    : "https://academyappbackend-wsi3.onrender.com/api/v1");
