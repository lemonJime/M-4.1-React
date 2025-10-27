import { createRoot } from "react-dom/client";
import { App } from "./app";
import "./scenes/styles.css";
// import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
// import { theme } from "./scenes/theme";

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <>
    <CssBaseline />
    <App />
  </>
);
