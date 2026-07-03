/* =========================
   🎨 GLASS STYLE
   Tous les styles du widget horloge/date, séparés du composant
   pour garder ClockWidget.jsx focalisé sur la logique.
========================= */

export const baseGlassHour = {
    width: 240,
    height: 100,
    backgroundColor: "rgba(255,255,255,0.03)",
    backdropFilter: "blur(4px)",
    WebkitBackdropFilter: "blur(4px)",
    border: "1px solid rgba(0, 0, 0, 0.08)",
    borderRadius: 5,
    padding: 2,
    color: "white",
    boxShadow: "0 10px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.15)",
    cursor: "grab",
    userSelect: "none",
};
export const baseGlassDate = {
    width: 100,
    height: 100,
    backgroundColor: "rgba(255,255,255,0.03)",
    backdropFilter: "blur(4px)",
    WebkitBackdropFilter: "blur(4px)",
    border: "1px solid rgba(0, 0, 0, 0.08)",
    borderRadius: 5,
    padding: 2,
    color: "white",
    boxShadow: "0 10px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.15)",
    cursor: "grab",
    userSelect: "none",
};

export const baseGlassMerged = {
    width: 380,
    height: 100,
    background:
        "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.08) 100%)",
    backdropFilter: "blur(4px)",
    WebkitBackdropFilter: "blur(4px)",
    border: "1px solid rgba(0, 0, 0, 0.08)",
    borderRadius: 6,
    padding: 2,
    color: "white",
    boxShadow:
        "0 12px 45px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.15)",
    cursor: "grab",
    userSelect: "none",
    transition: "box-shadow 0.2s ease",
    "&:hover": {
        boxShadow:
            "0 14px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2)",
    },
};

export const boxStyle = baseGlassHour;

export const mergedStyle = {
    ...baseGlassMerged,
    display: "flex",
    alignItems: "center",
    gap: 2.5,
    padding: 3,
};

export const mergedTimeColumnStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 0.5,
    flex: 1,
};

export const mergedDividerStyle = {
    width: "1px",
    alignSelf: "stretch",
    background:
        "linear-gradient(180deg, transparent, rgba(0,0,0,0.25), transparent)",
};

export const mergedDateColumnStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 0.25,
    minWidth: 90,
};

export const mergedDateStyle = {
    fontSize: 40,
    opacity: 0.85,
    textAlign: "center",
    color: "#aa2323",
    fontWeight: "bold",
    lineHeight: 1,
};
// =========================
// ⏰ TIME STYLE
// =========================
export const title = {
    fontSize: 18,
    opacity: 0.6,
    letterSpacing: 2,
    paddingTop: 2,
    color: "black",
    fontWeight: "bold",
};

export const timeZoneStyle = {
    fontSize: 12,
    opacity: 0.65,
    letterSpacing: 1.5,
    paddingBottom: 2,
    color: "black",
    fontWeight: 500,
    textTransform: "uppercase",
};

export const timeStyle = {
    fontSize: 32,
    fontWeight: "bold",
    lineHeight: 2,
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