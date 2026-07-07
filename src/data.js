(function () {
  window.CEO = window.CEO || {};
  const L = window.CEO.LOGIC;

  const STORAGE_KEY = "vectorlab_ceo_tracker_v2";

  const AREE = [
    { id: "cash", name: "Cash flow / Finanza", rotationDay: 1 }, // Lun
    { id: "bd", name: "Business Development", rotationDay: 2 }, // Mar
    { id: "pricing", name: "Pricing / Contratti", rotationDay: 3 }, // Mer
    { id: "hiring", name: "Hiring / Team Building", rotationDay: 4 }, // Gio
    { id: "product", name: "Direzione Prodotto / Strategia", rotationDay: 5 }, // Ven
  ];

  const ISO_AREA = { id: "iso", name: "Certificazione ISO", rotationDay: 5, time: "07:00–07:45" };

  const MANUAL_INDICATORS = [
    { id: "dashReport", label: "Report ricorrente da Dash attivo" },
    { id: "bdPipeline", label: "Pipeline BD con numeri esiste" },
    { id: "prodDoc", label: "Documento di direzione esiste" },
  ];

  const ISO_STATES = [
    { value: "non_iniziato", label: "Non iniziato" },
    { value: "in_corso", label: "In corso" },
    { value: "bloccato", label: "Bloccato" },
    { value: "completato", label: "Completato" },
  ];

  function defaultState() {
    return {
      startDate: L.todayISO(),
      log: [],
      pricingEvents: [],
      checkpoints: [],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) throw new Error("empty");
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Storage error:", e);
    }
  }

  window.CEO.DATA = {
    STORAGE_KEY,
    AREE,
    ISO_AREA,
    MANUAL_INDICATORS,
    ISO_STATES,
    defaultState,
    loadState,
    saveState,
  };
})();
