/** @param {import('fullcalendar').Calendar} cal */
export async function applyFcLocale(cal) {
  // An explicit empty code requests built-in English, even if the page has another language.
  const code = (window.CRM.fcLocaleCode ?? window.CRM.lang ?? "").toLowerCase();
  if (!code || code === "en") return;
  try {
    const mod = await import(
      /* webpackChunkName: "fc-locale" */
      /* webpackMode: "lazy" */
      `../../node_modules/fullcalendar/locales/${code}/index.js`
    );
    cal.batchRendering(() => {
      cal.setOption("locales", [mod.default]);
      cal.setOption("locale", mod.default.code);
    });
  } catch (e) {
    console.warn(`FullCalendar locale '${code}' unavailable, falling back to English:`, e);
  }
}
