/* Комплект gabinet-fizjoterapii. Аналитику ставит контейнер Google Tag Manager (СМ-09 «Смоков»):
   код контейнера стоит в каждой странице, smoke.js только кладёт события в dataLayer.
   Форма почты заводится основной сессией (П-84); пока FORM_ID пуст — красная полоса. */
window.SMOKE = {
  KIT: "gabinet-fizjoterapii",
  GTM_ID: "GTM-NW9NRRHN",  /* контейнер Google Tag Manager этого комплекта; счётчики ставит он (СМ-09) */
  FORM_ID: "6b2155a395add5377aa857ad"   /* Яндекс.Форма «сообщить о запуске», одно поле; после отправки — переход на экран оплаты с ?sent=1 */
};

/* Движок — общий, грузится страницей следом за этим файлом: https://super-romeo.github.io/smoki-base/v1/smoke-gtm.js (СМ-23). */
