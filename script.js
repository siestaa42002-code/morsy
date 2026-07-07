// Código Morse Internacional
// Punto: . / Raya: -

const MORSE = {
  // Letras (alfabeto latino base)
  "a": ".-",
  "b": "-...",
  "c": "-.-.",
  "d": "-..",
  "e": ".",
  "f": "..-.",
  "g": "--.",
  "h": "....",
  "i": "..",
  "j": ".---",
  "k": "-.-",
  "l": ".-..",
  "m": "--",
  "n": "-.",
  "o": "---",
  "p": ".--.",
  "q": "--.-",
  "r": ".-.",
  "s": "...",
  "t": "-",
  "u": "..-",
  "v": "...-",
  "w": ".--",
  "x": "-..-",
  "y": "-.--",
  "z": "--..",

  // Números
  "0": "-----",
  "1": ".----",
  "2": "..---",
  "3": "...--",
  "4": "....-",
  "5": ".....",
  "6": "-....",
  "7": "--...",
  "8": "---..",
  "9": "----.",

  // Puntuación básica
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "!": "-.-.--",
  "'": ".----.",
  "/": "-..-.",
  "(": "-.--.",
  ")": "-.--.-",
  "&": ".-...",
  ":": "---...",
  ";": "-.-.-.",
  "=": "-...-",
  "+": ".-.-.",
  "-": "-....-",
  "_": "..--.-",
  "\"": ".-..-.",
  "$": "...-..-",
  "@": ".--.-.",

  // Español extra
  "ñ": "--.--",
  "á": ".--.-",
  "é": "..-..",
  "í": "..",
  "ó": "---.",
  "ú": "..--",
};

const CATALOGO = {
  letras: [
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j",
    "k", "l", "m", "n", "o", "p", "q", "r", "s", "t",
    "u", "v", "w", "x", "y", "z"
  ],
  numeros: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
  puntuacion: [".", ",", "?", "!", "'", "/", "(", ")", ":", ";", "=", "+", "-", "@"],
};

const NIVELES = {
  1: ["e", "t", "a", "i", "m", "n"],
  2: ["e", "t", "a", "i", "m", "n", "s", "o", "r", "h"],
  3: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"],
  4: [
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"
  ],
  5: [
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    ".", ",", "?", "!", "'", "/", "@"
  ],
};

const PALABRAS_DICTADO = [
  "casa", "sol", "mar", "luz", "voz", "paz", "amor", "vida", "cielo", "flor",
  "libro", "mesa", "silla", "puerta", "tiempo", "musica", "papel", "gato", "perro"
];

function obtenerCatalogo() {
  return CATALOGO;
}

function obtenerCaracteresPorNivel(nivel) {
  return NIVELES[nivel] || NIVELES[1];
}

function obtenerMorse(caracter) {
  if (!caracter) return "";
  return MORSE[caracter.toLowerCase()] || "";
}

function textoAMorse(texto) {
  if (!texto) return "";
  return texto
    .toLowerCase()
    .split(" ")
    .map((palabra) => {
      return palabra
        .split("")
        .map((ch) => MORSE[ch] || "")
        .filter((c) => c !== "")
        .join(" ");
    })
    .join("   ");
}

function morseATexto(morse) {
  if (!morse) return "";
  const invertido = {};
  Object.keys(MORSE).forEach((k) => {
    invertido[MORSE[k]] = k;
  });
  return morse
    .split("   ")
    .map((palabra) => {
      return palabra
        .split(" ")
        .map((codigo) => invertido[codigo] || "?")
        .join("");
    })
    .join(" ");
}

function nombreCaracter(c) {
  if (!c) return "";
  const nombres = {
    ".": "punto",
    ",": "coma",
    "?": "signo de interrogación",
    "!": "signo de exclamación",
    "'": "apóstrofe",
    "/": "barra",
    "(": "paréntesis izquierdo",
    ")": "paréntesis derecho",
    ":": "dos puntos",
    ";": "punto y coma",
    "=": "igual",
    "+": "más",
    "-": "guion",
    "@": "arroba",
  };
  return nombres[c] || c.toUpperCase();
}