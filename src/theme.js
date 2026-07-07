(function () {
  window.CEO = window.CEO || {};

  // Token di colore e font ripresi da CapacityPlanner/src/App.jsx (oggetto `C`),
  // per coerenza visiva tra i due strumenti pur restando file/repo separati.
  window.CEO.THEME = {
    C: {
      bg: "#0C1030",
      panel: "#141A3C",
      raised: "#1E2752",
      chip: "#10153A",
      ink: "#EAF0FF",
      sub: "#8E97CE",
      line: "rgba(255,255,255,0.10)",
      lineStrong: "rgba(255,255,255,0.20)",
      red: "#CC2E48",
      redBg: "rgba(204,46,72,0.16)",
      green: "#1DB86E",
      greenBg: "rgba(29,184,110,0.14)",
      blue: "#2E85D6",
      gold: "#C49428",
    },
    AREA_COLOR: {
      cash: "#1DB86E",
      bd: "#2E85D6",
      pricing: "#C49428",
      hiring: "#9060D6",
      product: "#C86428",
      iso: "#1AA8A8",
    },
    DISP: '"Russo One","Arial Black",Impact,system-ui,sans-serif',
    SANS: '"Archivo",system-ui,-apple-system,"Segoe UI",sans-serif',
    MONO: '"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace',
  };
})();
