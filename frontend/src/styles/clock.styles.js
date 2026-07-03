/* =========================
   🎨 GLASS STYLE
   Tous les styles du widget horloge/date, séparés du composant
   pour garder ClockWidget.jsx focalisé sur la logique.
========================= */

export const baseGlassHour = {
    width: 240,
    height: 100,
    backgroundColor: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(0, 0, 0, 0)",
    borderRadius: 5,
    padding: 2,
    color: "white",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
    cursor: "grab",
    userSelect: "none",
};
export const baseGlassDate = {
    width: 100,
    height: 100,
    backgroundColor: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(0, 0, 0, 0)",
    borderRadius: 5,
    padding: 2,
    color: "white",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
    cursor: "grab",
    userSelect: "none",
};

export const baseGlassMerged = {
    width: 350,
    height: 100,   
    backgroundColor: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(0, 0, 0, 0)",
    borderRadius: 5,
    padding: 2,
    color: "white",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
    cursor: "grab",
    userSelect: "none",
};

export const boxStyle = baseGlassHour;

export const mergedStyle = {
    ...baseGlassMerged,
    display: "flex",
    alignItems: "baseline",
    gap: 1,
    padding: 3,
};

// =========================
// ⏰ TIME STYLE
// =========================
export const title = {
    fontSize: 18,
    opacity: 0.6,
    letterSpacing: 2,
    color: "black",
    fontWeight: "bold",
};

export const timeZoneStyle = {
    fontSize: 12,
    opacity: 0.6,
    letterSpacing: 2,
    lineHeight: 2.5,
    color: "black",
};

export const timeStyle = {
    fontSize: 32,
    fontWeight: "bold",
    lineHeight: 2.5,
    color: "black",
    display: "flex",
    justifyContent: "left",
    alignItems: "left",
};

export const timeRowStyle = {
    display: "flex",
    alignItems: "baseline",
    alignContent: "center",
    justifyContent: "center",
    gap: 4,
};


// =========================
// 📅 DATE STYLE
// =========================
export const dateStyle = {
    fontSize: 60,
    opacity: 0.8,
    textAlign: "center",
    color: "#aa2323",
    fontWeight: "bold",
};

export const dayStyle = {
    fontSize: 20,
    opacity: 0.8,
    fontWeight: "bold",
    color: "Black",
    textTransform: "capitalize",
};

export const monthStyle = {
    fontSize: 20,
    opacity: 0.8,
    fontWeight: "bold",
    color: "#252525",
    textTransform: "capitalize",
};

export const dateRowStyle = {
    display: "flex",
    alignItems: "baseline",
    alignContent: "center",
    justifyContent: "center",
    gap: 0.75,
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