const CONFIG = {
  // Animation timing (ms)
  timing: {
    flipDuration: 60,
    flipDelay: 50,
    cellStagger: 16
  },

  // Default board settings
  board: {
    cols: 40,
    rows: 8,
    theme: 'white'
  },

  // Character wheel - order matters for rotation
  wheel: [
    " ", "0","1","2","3","4","5","6","7","8","9",
    "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
    ".", ":", "-", "/", "+",
    "!","@","#","$","%","^","&","*","(",")","_","=","[","]","{","}","\\","|",";","'","\"",",","<",">","?","`","~",
    "🟩","🟦","🟥","🟨","🟪","🟫","⬛","⬜","🔴","🔵","🟢","🟡","🟠","🟣",
    "✈️","🧳","🕒","⭐","☀️","🌧️","🙂","😄","😅","😎","🚆","🚗","🚌","🏠","🏢","🏭","📱","💻","📺","🎵","🎮","⚽","🏀","🎾","🍕","🍔","☕","🍺","🎂","🎁","❤️","👍"
  ],

  // Demo text lines
  demo: [
    "BERLIN ✈️  TXL                          ",
    "12:45  GATE  B01                        ",
    "🧳  BOARDING  😎                         ",
    "☀️  ON TIME    ⭐                        ",
    "NEXT:  VIE  13:10                       ",
    "🚆  S-BAHN  5 MIN                        ",
    "HAVE A NICE DAY 🙂                       ",
    "Welcome to Split-Flap Display           "
  ]
};
