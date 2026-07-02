/* =========================
   🎨 GLASS STYLE
   Tous les styles du widget horloge/date, séparés du composant
   pour garder ClockWidget.jsx focalisé sur la logique.
========================= */

export const baseGlass = {
  width: 240,
  backgroundColor: "rgba(255,255,255,0.12)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  border: "1px solid rgba(255,255,255,0.2)",
  borderRadius: 16,
  padding: 2,
  color: "white",
  boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
  cursor: "grab",
  userSelect: "none",
};

export const boxStyle = baseGlass;

export const mergedStyle = {
  ...baseGlass,
  display: "flex",
  flexDirection: "column",
  gap: 1,
  padding: 3,
};

export const title = {
  fontSize: 12,
  opacity: 0.6,
  letterSpacing: 2,
};

export const timeStyle = {
  fontSize: 32,
  fontWeight: "bold",
  lineHeight: 1,
};

export const dateStyle = {
  fontSize: 14,
  opacity: 0.8,
};

// 👻 style de la boîte "date" quand elle est fusionnée dans l'horloge :
// invisible et non interactive, mais toujours montée dans le DOM
// (voir ClockWidget.jsx pour le pourquoi).
export const hiddenDateStyle = {
  ...boxStyle,
  opacity: 0,
  pointerEvents: "none",
  position: "absolute",
};