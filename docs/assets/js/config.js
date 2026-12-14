/*
 * Налаштування сайту NAVI.
 *
 * formEndpoint — URL, куди надсилаються заявки з усіх форм сайту (POST).
 *   Підійде будь-який обробник: Formspree, Google Apps Script (у Google Таблицю),
 *   вебхук Make/Zapier/n8n, власний бекенд або скрипт, що пересилає заявку в Telegram.
 *   Поки поле порожнє, форма відкриває поштовий клієнт із готовим листом на fallbackEmail.
 *
 * formFormat — 'json' (application/json) або 'form' (application/x-www-form-urlencoded,
 *   потрібен для Google Apps Script без CORS).
 */
window.NAVI_CONFIG = {
  formEndpoint: '',
  formFormat: 'json',
  fallbackEmail: 'avtoshkola.navi@gmail.com',
  thankYouUrl: 'dyakuyemo.html',
};
