import { mountSwitcher, applyStaticTranslations } from '../shared/lang.js';
import { mountThemeToggle } from '../shared/js/theme.js';
import { mountAccount } from '../shared/account.js';

const T = {
  es: {
    heroSub:   'Juegos de LoL Esports',
    c1title:'Adivina el Pro',        c1desc:'Consigue pistas con cada intento',
    c3title:'Roster Guess',          c3desc:'Adivina los rosters míticos de Worlds',
    c4desc:'Adivina al jugador por su carrera',
    c2desc:'Rellena la cuadrícula 3×3 de pro players',
    c5desc:'El nombre del pro player en 6 intentos',
    c6desc:'Agrupa 16 jugadores en 4 familias',
    legal:'Aviso legal', privacy:'Política de privacidad',
  },
  en: {
    heroSub:   'LoL Esports Games',
    c1title:'Guess the Pro',         c1desc:'Get clues with each attempt',
    c3title:'Roster Guess',          c3desc:'Guess the legendary Worlds rosters',
    c4desc:'Guess the player from their career',
    c2desc:'Fill the 3×3 pro player grid',
    c5desc:'The pro player’s name in 6 tries',
    c6desc:'Sort 16 players into 4 families',
    legal:'Legal notice', privacy:'Privacy policy',
  },
};

const topbar = document.querySelector('.topbar');
mountThemeToggle(topbar);
mountAccount(topbar, null);                  // inicio de sesión y estadísticas, como en los juegos
mountSwitcher(topbar);                       // dentro de la barra superior
applyStaticTranslations(T);
document.addEventListener('langchange', () => applyStaticTranslations(T));
