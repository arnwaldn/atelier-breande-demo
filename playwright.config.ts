import { defineConfig, devices } from '@playwright/test';

/**
 * Configuration Playwright — harnais de test du site vitrine « Atelier Bréande »
 * (démonstration, atelier de luminaires fictif — Lyon).
 *
 * Deux profils imposés, chromium pour les deux : mobile-360 (le plus contraint) et
 * desktop-1280. Chaque campagne joue sur les deux profils par défaut.
 *
 * PORT DÉDIÉ (4341) ET SERVEUR JAMAIS PARTAGÉ.
 * Piège déjà vécu sur un projet voisin de ce poste (Site web Freelance) : le port 4321,
 * défaut d'Astro, est occupé par un autre projet — avec « réutiliser un serveur
 * existant », Playwright s'était connecté à un site étranger et tous les échecs
 * venaient de là, pas du code testé. Une autre campagne a même testé une ANCIENNE
 * construction restée servie pendant une relecture. D'où reuseExistingServer: false et
 * une commande qui reconstruit TOUJOURS avant de servir : la campagne teste
 * systématiquement son propre livrable, jamais un reste ni un site étranger.
 */
const PORT = 4341;
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],

  use: {
    baseURL: BASE_URL,
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'mobile-360',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 360, height: 740 },
        isMobile: true,
        hasTouch: true,
      },
    },
    {
      name: 'desktop-1280',
      use: {
        ...devices['Desktop Chrome'],
        // 551 et non 800 (23/08/2026) : c'est la hauteur UTILE de l'ecran
      // d'Arnaud, a l'echelle Windows 150 % — le seul humain qui regarde ce
      // site tous les jours, et le gabarit de toutes ses captures. 800
      // n'etait la hauteur de personne. Etabli le 19/08 au beta-test in vivo
      // (global.css:206), jamais reporte dans le harnais : quatre jours de
      // controles a 900 px de haut ont laisse passer six defauts qu'il a vus
      // en une minute.
      viewport: { width: 1280, height: 551 },
      },
    },
  ],

  webServer: {
    // npm run build:nu construit le livrable RÉEL (sans les scripts de garde, hors
    // périmètre de ce harnais) ; npm run preview le sert sur le port 4341 fixé par
    // package.json. Le serveur est TOUJOURS reconstruit avant d'être servi.
    command: 'npm run build:nu && npm run preview',
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
