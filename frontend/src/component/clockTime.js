import Draggable from "react-draggable";
import { useState, useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import {
  boxStyle,
  baseGlassDate,
  mergedStyle,
  hiddenDateStyle,
  title,
  timeStyle,
  dateStyle,
  mergedDateStyle,
  dayStyle,
  monthStyle,
  dateRowStyle,
  timeZoneStyle,
  mergedTimeColumnStyle,
  mergedDividerStyle,
  mergedDateColumnStyle,
} from "../styles/clock.styles";

// 🔤 met une majuscule au début (locale-safe pour les accents fr)
const capitalize = (str) => str.charAt(0).toLocaleUpperCase("fr-FR") + str.slice(1);

// 📅 "Jeu." / "Juil." — diminutifs jour et mois, capitalisés
const shortWeekday = (d) => capitalize(d.toLocaleDateString("fr-FR", { weekday: "short" }));
const shortMonth = (d) => capitalize(d.toLocaleDateString("fr-FR", { month: "short" }));

// 🌍 "UTC+2" — dérivé du fuseau du navigateur, formaté en fr-FR
const getTimeZoneLabel = (d) => {
  const parts = new Intl.DateTimeFormat("fr-FR", {
    timeZoneName: "shortOffset",
  }).formatToParts(d);
  const tz = parts.find((p) => p.type === "timeZoneName");
  return tz ? tz.value : "";
};

export default function ClockWidget() {
  const [time, setTime] = useState(new Date());

  // 📍 positions indépendantes
  const [clockPos, setClockPos] = useState({ x: 100, y: 100 });
  const [datePos, setDatePos] = useState({ x: 100, y: 200 });

  // 🔗 état fusion
  const [merged, setMerged] = useState(false);

  // 🔁 compteur incrémenté à chaque bascule fusion <-> séparation.
  // Utilisé comme `key` sur le <Draggable> "date" pour forcer un
  // remount PROPRE de son instance react-draggable interne au moment
  // de la séparation. Sans ça, sur un double-clic, la séquence native
  // mousedown/mouseup/mousedown/mouseup/dblclick peut laisser l'état
  // interne de drag de react-draggable "coincé" (this.dragging reste
  // true), et la boîte date se remet alors à suivre la souris tant
  // qu'aucun nouveau mousedown/mouseup propre n'est intervenu. Le
  // remount se produit ici APRÈS la fin du geste (dblclick arrive
  // après le mouseup), donc ça ne casse rien, contrairement à un
  // remount en plein drag.
  const [resetKey, setResetKey] = useState(0);

  // 🎯 refs obligatoires avec React 18+ (sinon react-draggable utilise
  // findDOMNode en interne -> warning + refs instables en StrictMode)
  const clockRef = useRef(null);
  const dateRef = useRef(null);

  // 📌 refs "miroir" des positions/merged, TOUJOURS synchrones.
  // Le state React (clockPos, datePos, merged) peut être en retard
  // d'un render pendant une rafale d'événements onDrag (souris qui
  // bouge vite) : un handler qui lit l'AUTRE position via le state
  // "fermé" au moment du render peut lire une valeur périmée. C'est
  // ce qui causait l'aimantation asymétrique. Les refs sont à jour
  // immédiatement, donc on s'en sert pour les comparaisons.
  const clockPosRef = useRef(clockPos);
  const datePosRef = useRef(datePos);
  const mergedRef = useRef(merged);

  useEffect(() => {
    clockPosRef.current = clockPos;
  }, [clockPos]);
  useEffect(() => {
    datePosRef.current = datePos;
  }, [datePos]);
  useEffect(() => {
    mergedRef.current = merged;
  }, [merged]);

  const SNAP_DISTANCE = 70;

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // 🧮 distance euclidienne entre 2 points
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  // =========================
  // 🧲 IMPORTANT
  // =========================
  // Les 2 <Draggable> restent TOUJOURS montés, qu'on soit fusionné
  // ou non. On ne bascule jamais d'un arbre "2 boîtes" vers un arbre
  // "1 boîte" : ça démonterait le nœud en cours de drag et casserait
  // le geste. À la place, quand merged=true, la boîte "date" devient
  // invisible et suit passivement la position de la boîte "clock".
  // Comme la structure ne change jamais PENDANT un drag, on peut
  // tester l'aimantation en LIVE pendant onDrag, sans risque. Le seul
  // remount volontaire (via resetKey) se produit sur unmerge(), en
  // dehors de tout drag actif.

  // 🧲 logique de fusion partagée, appelée symétriquement depuis les
  // deux handlers pour garantir le même comportement dans les 2 sens.
  const trySnap = (movedKey, newPos) => {
    const otherPos =
      movedKey === "clock" ? datePosRef.current : clockPosRef.current;

    if (distance(newPos, otherPos) < SNAP_DISTANCE) {
      mergedRef.current = true;
      setMerged(true);
      // capture immédiate de l'autre boîte -> effet aimant
      if (movedKey === "clock") {
        datePosRef.current = newPos;
        setDatePos(newPos);
      } else {
        clockPosRef.current = newPos;
        setClockPos(newPos);
      }
    }
  };

  // =========================
  // 🧩 DRAG CLOCK
  // =========================
  const handleClockDrag = (_, data) => {
    const newClock = { x: data.x, y: data.y };
    clockPosRef.current = newClock;
    setClockPos(newClock);

    if (mergedRef.current) {
      // la date suit passivement la horloge
      datePosRef.current = newClock;
      setDatePos(newClock);
      return;
    }

    trySnap("clock", newClock);
  };

  // =========================
  // 🧩 DRAG DATE
  // =========================
  const handleDateDrag = (_, data) => {
    if (mergedRef.current) return; // la date ne se drag plus une fois fusionnée

    const newDate = { x: data.x, y: data.y };
    datePosRef.current = newDate;
    setDatePos(newDate);

    trySnap("date", newDate);
  };

  // =========================
  // 🧨 SEPARATION
  // =========================
  const unmerge = () => {
    mergedRef.current = false;
    setMerged(false);

    const newDatePos = {
      x: clockPosRef.current.x,
      y: clockPosRef.current.y + 80,
    };
    datePosRef.current = newDatePos;
    setDatePos(newDatePos);

    // 🔁 remount forcé du Draggable "date" -> reset de son état
    // interne (fix "la date reste accrochée à la souris")
    setResetKey((k) => k + 1);
  };

  return (
    <>
      {/* ⏰ CLOCK */}
      <Draggable
        nodeRef={clockRef}
        position={clockPos}
        onDrag={handleClockDrag}
        onStop={(_, d) => setClockPos({ x: d.x, y: d.y })}
      >
        <Box
          ref={clockRef}
          onDoubleClick={merged ? unmerge : undefined}
          sx={merged ? mergedStyle : boxStyle}
        >
          {merged ? (
            <>
              <Box sx={mergedTimeColumnStyle}>
                <Typography sx={title}>HORLOGE</Typography>
                <Typography sx={timeStyle}>
                  {time.toLocaleTimeString("fr-FR")}
                </Typography>
                <Typography sx={timeZoneStyle}>{getTimeZoneLabel(time)}</Typography>
              </Box>

              <Box sx={mergedDividerStyle} />

              <Box sx={mergedDateColumnStyle}>
                <Box sx={dateRowStyle}>
                  <Typography sx={dayStyle}>{shortWeekday(time)}</Typography>
                  <Typography sx={monthStyle}>{shortMonth(time)}</Typography>
                </Box>
                <Typography sx={mergedDateStyle}>
                  {time.toLocaleDateString("fr-FR", { day: "numeric" })}
                </Typography>
              </Box>
            </>
          ) : (
            <>
              <Typography sx={title}>HORLOGE</Typography>
              <Typography sx={timeStyle}>
                {time.toLocaleTimeString("fr-FR")}
              </Typography>
            </>
          )}
        </Box>
      </Draggable>

      {/* 📅 DATE */}
      <Draggable
        key={resetKey}
        nodeRef={dateRef}
        position={datePos}
        onDrag={handleDateDrag}
        onStop={(_, d) => !merged && setDatePos({ x: d.x, y: d.y })}
        disabled={merged}
      >
        <Box ref={dateRef} sx={merged ? hiddenDateStyle : baseGlassDate}>
          <Box sx={dateRowStyle}>
            <Typography sx={dayStyle}>{shortWeekday(time)}</Typography>
            <Typography sx={monthStyle}>{shortMonth(time)}</Typography>
          </Box>
          <Typography sx={dateStyle}>
            {time.toLocaleDateString("fr-FR", { day: "numeric" })}
          </Typography>
        </Box>
      </Draggable>
    </>
  );
}