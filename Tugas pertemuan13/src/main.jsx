
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

console.log("React berhasil dimuat");

const rootElement = document.getElementById("root");

console.log("Root ditemukan:", rootElement);

ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
