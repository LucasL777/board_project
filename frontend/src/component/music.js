import Draggable from "react-draggable";
import { useRef } from "react";
import { Box, Typography } from "@mui/material";
import { boxStyle, title } from "../styles/clock.styles";

export default function MusicWidget() {
  const musicRef = useRef(null);

  return (
    <Draggable nodeRef={musicRef}>
      <Box
        ref={musicRef}
        sx={{
          ...boxStyle,
          position: "fixed",
          bottom: 20,
          left: 20,
          zIndex: 9999,
        }}
      >
        <Typography sx={title}>MUSIQUE</Typography>
      </Box>
    </Draggable>
  );
}