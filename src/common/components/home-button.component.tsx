import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";

interface HomeButtonProps {
  variant?: "github" | "rickmorty";
}

export const HomeButton: React.FC<HomeButtonProps> = ({
  variant = "github",
}) => {
  const styles = {
    github: {
      backgroundColor: "#d90429",
      color: "#ffffff",
      fontWeight: 600,
      padding: "8px 24px",
      borderRadius: "8px",
      textTransform: "none" as const,
      transition: "all 0.3s ease",
      "&:hover": {
        backgroundColor: "#ef233c",
        transform: "translateY(-2px)",
        boxShadow: "0 4px 12px rgba(217, 4, 41, 0.4)",
      },
    },
    rickmorty: {
      backgroundColor: "#97ce4c",
      color: "#050505",
      fontWeight: 700,
      fontFamily: '"Chivo", sans-serif',
      padding: "12px 28px",
      borderRadius: "12px",
      textTransform: "none" as const,
      fontSize: "1.1rem",
      border: "2px solid #97ce4c",
      transition: "all 0.3s ease",
      "&:hover": {
        backgroundColor: "#f0e14a",
        borderColor: "#f0e14a",
        transform: "translateY(-3px)",
        boxShadow: "0 6px 20px rgba(151, 206, 76, 0.4)",
      },
    },
  };

  return (
    <Button component={Link} to="/" variant="contained" sx={styles[variant]}>
      🏠 Home
    </Button>
  );
};
