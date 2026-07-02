import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "@fontsource/ballet";

import Clock from "../component/clockTime";

function Accueil() {

  // Force le body et html à occuper toute la largeur/hauteur
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.documentElement.style.width = "100%";
    document.documentElement.style.height = "100%";
  }, []);

  const navigate = useNavigate();

  // rendu du composant
  return (
    <Box
      sx={{
        width: "100vw",          
        height: "100vh",        
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",      // évite les scrollbars parasites
        background: "linear-gradient(135deg, #4a536b, #aed6dc )",
      }}
    >
      <Clock />
    </Box>
  );
}

export default Accueil;
