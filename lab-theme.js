(function () {
  const THEMES = ["dark", "light", "forest", "sunset", "ocean", "neon", "aurora"];
  const STORAGE_KEYS = ["cuerdas_tensas_theme", "physics_theme", "app-theme"];
  const BUTTON_SELECTOR = ".theme-tray [data-theme], .theme-picker [data-theme], .theme-dot, .theme-btn";
  const root = document.documentElement;
  let canvasPalette = null;
  let initialized = false;

  function readStoredTheme() {
    for (const key of STORAGE_KEYS) {
      const value = localStorage.getItem(key);
      if (THEMES.includes(value)) {
        return value;
      }
    }

    const current = root.getAttribute("data-theme");
    return THEMES.includes(current) ? current : "dark";
  }

  function writeStoredTheme(theme) {
    for (const key of STORAGE_KEYS) {
      localStorage.setItem(key, theme);
    }
  }

  function syncButtons(theme) {
    document.querySelectorAll(BUTTON_SELECTOR).forEach((button) => {
      const buttonTheme =
        button.dataset.theme ??
        button.dataset.themeVal ??
        button.getAttribute("data-theme");

      const active = buttonTheme === theme;
      button.classList.toggle("active", active);
      button.classList.toggle("active-theme", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function notifyParent(theme) {
    if (!window.parent || window.parent === window) {
      return;
    }

    try {
      window.parent.postMessage({ type: "themeChanged", theme, source: "cuerdas-tensas-animation" }, "*");
    } catch (error) {
      console.warn("No se pudo enviar el tema al padre:", error);
    }
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function parseCssColor(value) {
    if (typeof value !== "string") return null;
    const input = value.trim().toLowerCase();
    if (!input) return null;

    if (input.startsWith("#")) {
      const hex = input.slice(1);
      if (hex.length === 3 || hex.length === 4) {
        const r = Number.parseInt(hex[0] + hex[0], 16);
        const g = Number.parseInt(hex[1] + hex[1], 16);
        const b = Number.parseInt(hex[2] + hex[2], 16);
        const a = hex.length === 4 ? Number.parseInt(hex[3] + hex[3], 16) / 255 : 1;
        return { r, g, b, a };
      }

      if (hex.length === 6 || hex.length === 8) {
        const r = Number.parseInt(hex.slice(0, 2), 16);
        const g = Number.parseInt(hex.slice(2, 4), 16);
        const b = Number.parseInt(hex.slice(4, 6), 16);
        const a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1;
        return { r, g, b, a };
      }
    }

    const rgbMatch = input.match(/^rgba?\(([^)]+)\)$/);
    if (rgbMatch) {
      const parts = rgbMatch[1].split(",").map((part) => part.trim());
      if (parts.length >= 3) {
        const r = Number.parseFloat(parts[0]);
        const g = Number.parseFloat(parts[1]);
        const b = Number.parseFloat(parts[2]);
        const a = parts.length >= 4 ? Number.parseFloat(parts[3]) : 1;
        if ([r, g, b, a].every(Number.isFinite)) {
          return { r, g, b, a };
        }
      }
    }

    return null;
  }

  function rgbaToString({ r, g, b, a }) {
    return `rgba(${Math.round(clamp(r, 0, 255))}, ${Math.round(clamp(g, 0, 255))}, ${Math.round(clamp(b, 0, 255))}, ${clamp(a, 0, 1)})`;
  }

  function rgbToHsl(r, g, b) {
    const red = r / 255;
    const green = g / 255;
    const blue = b / 255;
    const max = Math.max(red, green, blue);
    const min = Math.min(red, green, blue);
    const delta = max - min;

    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (delta !== 0) {
      s = delta / (1 - Math.abs(2 * l - 1));
      switch (max) {
        case red:
          h = 60 * (((green - blue) / delta) % 6);
          break;
        case green:
          h = 60 * ((blue - red) / delta + 2);
          break;
        default:
          h = 60 * ((red - green) / delta + 4);
          break;
      }
    }

    if (h < 0) h += 360;
    return { h, s, l };
  }

  function hslToRgb(h, s, l) {
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const hp = h / 60;
    const x = c * (1 - Math.abs((hp % 2) - 1));
    let r1 = 0;
    let g1 = 0;
    let b1 = 0;

    if (hp >= 0 && hp < 1) {
      r1 = c;
      g1 = x;
    } else if (hp < 2) {
      r1 = x;
      g1 = c;
    } else if (hp < 3) {
      g1 = c;
      b1 = x;
    } else if (hp < 4) {
      g1 = x;
      b1 = c;
    } else if (hp < 5) {
      r1 = x;
      b1 = c;
    } else {
      r1 = c;
      b1 = x;
    }

    const m = l - c / 2;
    return {
      r: (r1 + m) * 255,
      g: (g1 + m) * 255,
      b: (b1 + m) * 255,
    };
  }

  function readCanvasPalette() {
    const styles = getComputedStyle(root);
    const read = (name, fallback) => parseCssColor(styles.getPropertyValue(name).trim()) || parseCssColor(fallback);
    return {
      bg: read("--bg-primary", "#050806"),
      text: read("--text", "#f8fafc"),
      muted: read("--muted", "#94a3b8"),
      primary: read("--accent", "#06b6d4"),
      secondary: read("--accent-alt", "#b100e8"),
      success: read("--accent-success", styles.getPropertyValue("--accent-third").trim() || "#22c55e"),
      gold: read("--accent-gold", "#f59e0b"),
    };
  }

  function hueFamily(hue) {
    if (hue >= 335 || hue < 25) return "secondary";
    if (hue < 70) return "gold";
    if (hue < 165) return "success";
    if (hue < 250) return "primary";
    return "secondary";
  }

  function recolorCanvasColor(value) {
    if (typeof value !== "string") return value;
    const parsed = parseCssColor(value);
    if (!parsed) return value;

    const { r, g, b, a } = parsed;
    if (a === 0) return value;

    const hsl = rgbToHsl(r, g, b);
    if (hsl.l < 0.12) {
      return rgbaToString({ ...canvasPalette.bg, a });
    }

    if (hsl.s < 0.08) {
      if (hsl.l > 0.9) {
        return rgbaToString({ ...canvasPalette.text, a });
      }
      return rgbaToString({ ...canvasPalette.muted, a: Math.max(a, 0.45) });
    }

    const target = canvasPalette[hueFamily(hsl.h)] || canvasPalette.primary;
    const targetHsl = rgbToHsl(target.r, target.g, target.b);
    const remapped = hslToRgb(targetHsl.h, Math.max(hsl.s, 0.45), clamp(hsl.l, 0.28, 0.72));
    return rgbaToString({ ...remapped, a });
  }

  function patchCanvasStyles() {
    if (window.__cuerdasTensasCanvasThemePatched) {
      return;
    }

    const contextProto = window.CanvasRenderingContext2D?.prototype;
    const gradientProto = window.CanvasGradient?.prototype;

    if (contextProto) {
      ["fillStyle", "strokeStyle", "shadowColor"].forEach((property) => {
        const descriptor = Object.getOwnPropertyDescriptor(contextProto, property);
        if (!descriptor?.set || !descriptor?.get) {
          return;
        }

        Object.defineProperty(contextProto, property, {
          configurable: true,
          enumerable: descriptor.enumerable,
          get: descriptor.get,
          set(value) {
            descriptor.set.call(this, recolorCanvasColor(value));
          },
        });
      });
    }

    if (gradientProto) {
      const addColorStop = gradientProto.addColorStop;
      if (typeof addColorStop === "function") {
        Object.defineProperty(gradientProto, "addColorStop", {
          configurable: true,
          writable: true,
          value(offset, color) {
            return addColorStop.call(this, offset, recolorCanvasColor(color));
          },
        });
      }
    }

    window.__cuerdasTensasCanvasThemePatched = true;
  }

  function applyTheme(theme, options = {}) {
    const { persist = true, notifyParent: shouldNotifyParent = false } = options;
    const nextTheme = THEMES.includes(theme) ? theme : "dark";

    root.setAttribute("data-theme", nextTheme);
    canvasPalette = readCanvasPalette();

    if (persist) {
      writeStoredTheme(nextTheme);
    }

    syncButtons(nextTheme);

    if (shouldNotifyParent) {
      notifyParent(nextTheme);
    }
  }

  function initializeLabTheme() {
    if (initialized) {
      applyTheme(readStoredTheme(), { persist: false, notifyParent: false });
      return;
    }

    initialized = true;

    document.addEventListener("click", (event) => {
      const button = event.target.closest(BUTTON_SELECTOR);
      if (!button) {
        return;
      }

      const theme =
        button.dataset.theme ??
        button.dataset.themeVal ??
        button.getAttribute("data-theme");

      if (THEMES.includes(theme)) {
        applyTheme(theme, { persist: true, notifyParent: true });
      }
    });

    window.addEventListener("message", (event) => {
      if (event.data?.type === "setTheme" && THEMES.includes(event.data.theme)) {
        applyTheme(event.data.theme, { persist: true, notifyParent: false });
      }
    });

    patchCanvasStyles();
    applyTheme(readStoredTheme(), { persist: false, notifyParent: false });
  }

  window.applyUniversalTheme = applyTheme;
  window.initializeLabTheme = initializeLabTheme;
})();
