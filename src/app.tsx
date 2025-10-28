import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { CompanyProvider } from "@/scenes";
import { AppRouter } from "./core"; 

export const App = () => {
  return (
    <Router>
      <CompanyProvider>
        <AppRouter />
      </CompanyProvider>
    </Router>
  );
};
