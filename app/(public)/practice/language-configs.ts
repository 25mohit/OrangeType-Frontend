export type Language = "en" | "hi";

export type KeyboardCode =
  | "KeyQ"
  | "KeyW"
  | "KeyE"
  | "KeyR"
  | "KeyT"
  | "KeyY"
  | "KeyU"
  | "KeyI"
  | "KeyO"
  | "KeyP"
  | "KeyA"
  | "KeyS"
  | "KeyD"
  | "KeyF"
  | "KeyG"
  | "KeyH"
  | "KeyJ"
  | "KeyK"
  | "KeyL"
  | "KeyZ"
  | "KeyX"
  | "KeyC"
  | "KeyV"
  | "KeyB"
  | "KeyN"
  | "KeyM";

export type KeyboardLayer = Record<KeyboardCode, string>;

export type LanguageConfig = {
  label: string;
  fontClass: string;
  layers: {
    default: KeyboardLayer;
    shift: KeyboardLayer;
  };
};

export const KEYBOARD_ROWS: KeyboardCode[][] = [
  ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP"],
  ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL"],
  ["KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM"],
];

export const LANGUAGE_CONFIGS: Record<Language, LanguageConfig> = {
  en: {
    label: "English",
    fontClass: "font-sans",
    layers: {
      default: {
        KeyQ: "q",
        KeyW: "w",
        KeyE: "e",
        KeyR: "r",
        KeyT: "t",
        KeyY: "y",
        KeyU: "u",
        KeyI: "i",
        KeyO: "o",
        KeyP: "p",
        KeyA: "a",
        KeyS: "s",
        KeyD: "d",
        KeyF: "f",
        KeyG: "g",
        KeyH: "h",
        KeyJ: "j",
        KeyK: "k",
        KeyL: "l",
        KeyZ: "z",
        KeyX: "x",
        KeyC: "c",
        KeyV: "v",
        KeyB: "b",
        KeyN: "n",
        KeyM: "m",
      },
      shift: {
        KeyQ: "Q",
        KeyW: "W",
        KeyE: "E",
        KeyR: "R",
        KeyT: "T",
        KeyY: "Y",
        KeyU: "U",
        KeyI: "I",
        KeyO: "O",
        KeyP: "P",
        KeyA: "A",
        KeyS: "S",
        KeyD: "D",
        KeyF: "F",
        KeyG: "G",
        KeyH: "H",
        KeyJ: "J",
        KeyK: "K",
        KeyL: "L",
        KeyZ: "Z",
        KeyX: "X",
        KeyC: "C",
        KeyV: "V",
        KeyB: "B",
        KeyN: "N",
        KeyM: "M",
      },
    },
  },
  hi: {
    label: "हिन्दी",
    fontClass: "font-hindi",
    layers: {
      default: {
        KeyQ: "ौ",
        KeyW: "ै",
        KeyE: "ा",
        KeyR: "ी",
        KeyT: "ू",
        KeyY: "ब",
        KeyU: "ह",
        KeyI: "ग",
        KeyO: "द",
        KeyP: "ज",
        KeyA: "ो",
        KeyS: "े",
        KeyD: "्",
        KeyF: "ि",
        KeyG: "ु",
        KeyH: "प",
        KeyJ: "र",
        KeyK: "क",
        KeyL: "त",
        KeyZ: "ं",
        KeyX: "म",
        KeyC: "न",
        KeyV: "व",
        KeyB: "ल",
        KeyN: "स",
        KeyM: "य",
      },
      shift: {
        KeyQ: "औ",
        KeyW: "ऐ",
        KeyE: "आ",
        KeyR: "ई",
        KeyT: "ऊ",
        KeyY: "भ",
        KeyU: "ङ",
        KeyI: "घ",
        KeyO: "ध",
        KeyP: "झ",
        KeyA: "ओ",
        KeyS: "ए",
        KeyD: "अ",
        KeyF: "इ",
        KeyG: "उ",
        KeyH: "फ",
        KeyJ: "ऱ",
        KeyK: "ख",
        KeyL: "थ",
        KeyZ: "ँ",
        KeyX: "ण",
        KeyC: "ष",
        KeyV: "ॲ",
        KeyB: "ळ",
        KeyN: "श",
        KeyM: "य़",
      },
    },
  },
};
