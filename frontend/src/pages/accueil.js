import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "@fontsource/ballet";

import Clock from "../component/clockTime";
import Music from "../component/music";

function Accueil() {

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
      <Music />
    </Box>
  );
}

export default Accueil;
