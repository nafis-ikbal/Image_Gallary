import axios from "axios";

const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

if (!UNSPLASH_ACCESS_KEY) {
  console.error(
    "Missing Unsplash Access Key. Please set VITE_UNSPLASH_ACCESS_KEY in a .env file at the project root."
  );
}

//create api
const API = axios.create({
  baseURL: "https://api.unsplash.com/",
  params: {
    client_id: UNSPLASH_ACCESS_KEY,
    per_page: 16,
  },
});

export {API};
