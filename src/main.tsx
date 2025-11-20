import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import RouterPkg from "react-router-dom";
const { BrowserRouter } = RouterPkg;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
