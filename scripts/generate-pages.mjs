import { mkdir, writeFile } from "node:fs/promises";
import { dirname, relative } from "node:path/posix";

const root = new URL("../", import.meta.url);
const domain = "https://tangounicornio.lv/";
const brand = "TangoUnicornio";
const february = "events/tango-weekend-february-2027/";
const februaryFacebookUrl = "https://www.facebook.com/events/991041200744407/";
const pastEvent = "archive/unicornio-tango-weekend-2026/";
const poster = "assets/tango-weekend-february-2027";

const languages = {
  en: {
    skip: "Skip to content",
    navigation: "Main navigation",
    language: "Language",
    events: "Events",
    upcoming: "Upcoming events",
    archive: "Events archive",
    homeTitle: "Tango Events 2027",
    homeDescription: "TangoUnicornio dates for 2027: Tango Weekend in Latvia on February 12–14 and an October weekend on October 8–10.",
    country: "Latvia",
    februaryDate: ["February 12", "14, 2027"],
    artistSubtitle: "Elena Sergienko & Sergiy Podbolotnyy",
    firstTime: "Together in Latvia for the first time.",
    eventDescription: "Elena Sergienko and Sergiy Podbolotnyy together in Latvia for the first time.",
    posterAlt: "Tango Weekend poster featuring Elena Sergienko and Sergiy Podbolotnyy",
    details: "Event details",
    facebookEvent: "View event on Facebook",
    eventUpdate: "Venue, programme and registration details will be shared here.",
    saveDate: "Save the date",
    octoberTitle: "October Tango Weekend",
    octoberDate: ["October 8", "10, 2027"],
    moreDetails: "More details to come.",
    archiveDescription: "Past TangoUnicornio events.",
    pastDate: ["October 23", "25, 2026"],
    pastPlace: "Riga, Latvia",
    pastArtists: "Yanina Muzyka and Emmanuel Casal",
    pastPosterAlt: "Yanina Muzyka and Emmanuel Casal dancing in Riga",
    viewArchive: "View event archive",
  },
  lv: {
    skip: "Pāriet uz saturu",
    navigation: "Galvenā navigācija",
    language: "Valoda",
    events: "Pasākumi",
    upcoming: "Gaidāmie pasākumi",
    archive: "Pasākumu arhīvs",
    homeTitle: "Tango pasākumi 2027",
    homeDescription: "TangoUnicornio 2027. gada pasākumi: Tango Weekend Latvijā no 12. līdz 14. februārim un tango nedēļas nogale no 8. līdz 10. oktobrim.",
    country: "Latvija",
    februaryDate: ["12.", "14. februāris, 2027"],
    artistSubtitle: "Elena Sergienko un Sergiy Podbolotnyy",
    firstTime: "Pirmo reizi kopā Latvijā.",
    eventDescription: "Elena Sergienko un Sergiy Podbolotnyy pirmo reizi kopā Latvijā.",
    posterAlt: "Tango Weekend afiša. Elena Sergienko un Sergiy Podbolotnyy.",
    details: "Par pasākumu",
    facebookEvent: "Atvērt pasākumu Facebook",
    eventUpdate: "Šeit publicēsim informāciju par norises vietu, programmu un reģistrāciju.",
    saveDate: "Atzīmē kalendārā",
    octoberTitle: "Tango nedēļas nogale oktobrī",
    octoberDate: ["8.", "10. oktobris, 2027"],
    moreDetails: "Plašāka informācija sekos.",
    archiveDescription: "Aizvadītie TangoUnicornio pasākumi.",
    pastDate: ["23.", "25. oktobris, 2026"],
    pastPlace: "Rīga, Latvija",
    pastArtists: "Yanina Muzyka un Emmanuel Casal",
    pastPosterAlt: "Yanina Muzyka un Emmanuel Casal dejo Rīgā",
    viewArchive: "Atvērt pasākuma arhīvu",
  },
  ru: {
    skip: "Перейти к содержанию",
    navigation: "Основная навигация",
    language: "Язык",
    events: "События",
    upcoming: "Предстоящие события",
    archive: "Архив событий",
    homeTitle: "Танго-события 2027",
    homeDescription: "События TangoUnicornio в 2027 году: Tango Weekend в Латвии 12–14 февраля и танго-уикенд 8–10 октября.",
    country: "Латвия",
    februaryDate: ["12", "14 февраля 2027"],
    artistSubtitle: "Елена Сергиенко и Сергей Подболотный",
    firstTime: "Впервые вместе в Латвии.",
    eventDescription: "Елена Сергиенко и Сергей Подболотный впервые вместе в Латвии.",
    posterAlt: "Афиша Tango Weekend с Еленой Сергиенко и Сергеем Подболотным",
    details: "О событии",
    facebookEvent: "Открыть событие в Facebook",
    eventUpdate: "Здесь появится информация о месте проведения, программе и регистрации.",
    saveDate: "Сохраните дату",
    octoberTitle: "Танго-уикенд в октябре",
    octoberDate: ["8", "10 октября 2027"],
    moreDetails: "Подробности появятся позже.",
    archiveDescription: "Прошедшие события TangoUnicornio.",
    pastDate: ["23", "25 октября 2026"],
    pastPlace: "Рига, Латвия",
    pastArtists: "Янина Музыка и Эммануэль Касаль",
    pastPosterAlt: "Янина Музыка и Эммануэль Касаль танцуют в Риге",
    viewArchive: "Открыть архив события",
  },
};

const defaultLanguage = "lv";
const languageNames = { lv: "Latviešu", en: "English", ru: "Русский" };

function route(page, language) {
  const suffix = language === "en" ? "" : `${language}/`;
  switch (page) {
    case "home": return language === defaultLanguage ? "" : `events/${language}/`;
    case "event": return february + suffix;
    case "archive": return `archive/${suffix}`;
    case "past": return pastEvent + suffix;
  }
}

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function dateRange(start, end, [first, last]) {
  return `<time datetime="${start}">${first}</time>–<time datetime="${end}">${last}</time>`;
}

function pageData(page, content, url, language) {
  if (page === "home") {
    return {
      title: `${brand} | ${content.homeTitle}`,
      description: content.homeDescription,
      schema: { "@context": "https://schema.org", "@type": "WebSite", name: brand, url, inLanguage: language },
    };
  }

  if (page === "event") {
    return {
      title: `Tango Weekend · ${content.februaryDate.join("–")} | ${brand}`,
      description: content.eventDescription,
      schema: {
        "@context": "https://schema.org",
        "@type": "DanceEvent",
        name: "Tango Weekend",
        description: content.eventDescription,
        url,
        inLanguage: language,
        image: `${domain}${poster}.jpg`,
        startDate: "2027-02-12",
        endDate: "2027-02-14",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: { "@type": "Country", name: "Latvia" },
        performer: [
          { "@type": "Person", name: "Elena Sergienko" },
          { "@type": "Person", name: "Sergiy Podbolotnyy" },
        ],
        organizer: { "@type": "Organization", name: brand, url: domain },
      },
    };
  }

  return { title: `${content.archive} | ${brand}`, description: content.archiveDescription };
}

function alternateLinks(page) {
  const alternates = Object.keys(languageNames).map((language) => [language, route(page, language)]);
  alternates.push(["x-default", route(page, defaultLanguage)]);
  return alternates.map(([language, path]) => `    <link rel="alternate" hreflang="${language}" href="${domain}${path}" />`).join("\n");
}

function header(page, language, content, link, asset) {
  const wordmarkCurrent = page === "home" ? ' aria-current="page"' : "";
  const archiveCurrent = page === "archive" ? ' aria-current="page"' : "";
  const languageLinks = Object.entries(languageNames).map(([code, name]) => {
    const label = `lang="${code}" hreflang="${code}" aria-label="${name}"`;
    const current = code === language ? ' aria-current="page"' : "";
    return `<a ${label} href="${link(page, code)}"${current}>${code.toUpperCase()}</a>`;
  });

  return `    <a class="skip-link" href="#main">${content.skip}</a>
    <header class="site-header frame">
      <a class="wordmark" href="${link("home")}"${wordmarkCurrent}>
        <img src="${asset("assets/favicon.svg")}" alt="" width="34" height="34" />
        ${brand}
      </a>
      <div class="header-controls">
        <nav class="event-nav" aria-label="${content.navigation}">
          <details class="event-menu">
            <summary>${content.events}</summary>
            <div class="event-menu-links">
              <a href="${link("home")}#events"${wordmarkCurrent}>${content.upcoming}</a>
              <a href="${link("archive")}"${archiveCurrent}>${content.archive}</a>
            </div>
          </details>
        </nav>
        <nav class="language-picker" aria-label="${content.language}">
          ${languageLinks.join("\n          ")}
        </nav>
      </div>
    </header>`;
}

function posterImage(content, asset, sizes) {
  return `<img
          class="poster"
          src="${asset(`${poster}.jpg`)}"
          srcset="${asset(`${poster}-900.jpg`)} 900w, ${asset(`${poster}.jpg`)} 1734w"
          sizes="${sizes}"
          width="1734" height="907"
          fetchpriority="high"
          alt="${content.posterAlt}"
        />`;
}

function mainContent(page, content, link, asset) {
  const dates = dateRange("2027-02-12", "2027-02-14", content.februaryDate);
  if (page === "home") {
    return `    <main class="frame" id="main">
      <section class="intro" id="events" aria-labelledby="events-title">
        <p class="label">${brand} · 2027</p>
        <h1 id="events-title">${content.upcoming}</h1>
      </section>

      <article class="feature" aria-labelledby="february-title">
        <div class="feature-copy">
          <p class="label">${content.country}</p>
          <h2 id="february-title">Tango Weekend</h2>
          <p class="event-date">${dates}</p>
          <p class="event-description">${content.eventDescription}</p>
          <a class="button" href="${link("event")}">${content.details}</a>
        </div>
        ${posterImage(content, asset, "(max-width: 760px) calc(100vw - 72px), (max-width: 1200px) 65vw, 787px")}
      </article>

      <article class="date-card" aria-labelledby="october-title">
        <div>
          <p class="label">${content.saveDate}</p>
          <h2 id="october-title">${content.octoberTitle}</h2>
          <p class="event-description">${content.moreDetails}</p>
        </div>
        <p class="date-card-date">${dateRange("2027-10-08", "2027-10-10", content.octoberDate)}</p>
      </article>
    </main>`;
  }

  if (page === "event") {
    return `    <main class="frame event-page" id="main">
      <div class="intro">
        <p class="label">${content.country} · ${dates}</p>
        <h1>Tango Weekend</h1>
        <p class="subtitle">${escapeHtml(content.artistSubtitle)}</p>
        <p class="event-description">${content.firstTime}</p>
        <a class="button" href="${februaryFacebookUrl}">${content.facebookEvent}</a>
      </div>
      ${posterImage(content, asset, "(max-width: 1320px) calc(100vw - 32px), 1220px")}
      <p class="event-update">${content.eventUpdate}</p>
    </main>`;
  }

  return `    <main class="frame archive-page" id="main">
      <div class="intro">
        <h1>${content.archive}</h1>
      </div>
      <ol class="archive-list">
        <li>
          <article class="feature" aria-labelledby="past-event-title">
            <div class="feature-copy">
              <p class="label">${content.pastPlace}</p>
              <h2 id="past-event-title">Unicornio Tango Weekend</h2>
              <p class="event-date">${dateRange("2026-10-23", "2026-10-25", content.pastDate)}</p>
              <p class="event-description">${content.pastArtists}</p>
              <a class="button" href="${link("past")}">${content.viewArchive}</a>
            </div>
            <img class="poster" src="${asset(`${pastEvent}assets/unicornio-cover-1280.webp`)}"
              width="1280" height="670" alt="${content.pastPosterAlt}" />
          </article>
        </li>
      </ol>
    </main>`;
}

function renderPage(page, language, content) {
  const path = route(page, language);
  const url = domain + path;
  const asset = (file) => relative(path || ".", file);
  const link = (target, code = language) => asset(`${route(target, code)}index.html`);
  const { title, description, schema } = pageData(page, content, url, language);
  const seo = schema ? `    <link rel="canonical" href="${url}" />
${alternateLinks(page)}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${brand}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${domain}${poster}.jpg" />
    <meta property="og:image:alt" content="${content.posterAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">
${JSON.stringify(schema, null, 2).replace(/^/gm, "      ")}
    </script>` : '    <meta name="robots" content="noindex, noimageindex" />';

  return `<!doctype html>
<!-- Generated by scripts/generate-pages.mjs. -->
<html lang="${language}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#170e13" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
${seo}
    <link rel="icon" href="${asset("assets/favicon.svg")}" type="image/svg+xml" />
    <link rel="stylesheet" href="${asset("styles.css")}" />
  </head>
  <body>
${header(page, language, content, link, asset)}

${mainContent(page, content, link, asset)}
  </body>
</html>
`;
}

async function write(path, content) {
  await mkdir(new URL(`${dirname(path)}/`, root), { recursive: true });
  await writeFile(new URL(path, root), content);
}

for (const [language, content] of Object.entries(languages)) {
  for (const page of ["home", "event", "archive"]) {
    await write(`${route(page, language)}index.html`, renderPage(page, language, content));
  }
}

const urls = ["home", "event"].flatMap((page) => Object.keys(languageNames).map((language) => route(page, language)));
await write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url>
    <loc>${domain}${path}</loc>
  </url>`).join("\n")}
</urlset>
`);
