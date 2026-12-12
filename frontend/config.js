const isProduction = window.location.hostname !== "localhost" &&
                     window.location.hostname !== "127.0.0.1";

window.API_BASE = isProduction
    ? "https://your-backend.onrender.com"
    : "http://127.0.0.1:8000";