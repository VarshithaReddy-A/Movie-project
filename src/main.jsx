import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./app/store";

// 🔥 IMPORT TOASTIFY COMPONENTS & STYLES
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
      
      {/* 🔥 GLOBAL TOAST CONFIGURATION */}
      <ToastContainer 
        position="top-right" 
        theme="dark" 
        autoClose={3000} 
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
      />
    </BrowserRouter>
  </Provider>
);