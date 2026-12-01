import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// start Firebase (and its analytics) once the page has finished loading
window.addEventListener("load", () => {
  import("./firebase.js").catch(() => {});
});
