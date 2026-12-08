import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, relative } from "node:path/posix";
import { februaryEvent } from "./february-event.mjs";

const root = new URL("../", import.meta.url);
const domain = "https://tangounicornio.lv/";
const brand = "TangoUnicornio";
const february = "events/tango-weekend-february-2027/";
const februaryFacebookUrl = "https://www.facebook.com/events/991041200744407/";
const februaryRegistrationUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfnIVkJRoArf9EmPxaeU98btBRHIPdmX6wacltV9W-2t3MSZw/viewform";
const pastEvent = "archive/unicornio-tango-weekend-2026/";
const poster = "assets/tango-weekend-february-2027";
const unicornSvg = (await readFile(new URL(`${pastEvent}assets/unicorn-runner.svg`, root), "utf8")).trim();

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
    eventTitle: "Tango Weekend 2027: Elena Sergienko & Sergiy Podbolotnyy",
    eventMetaDescription: "Tango Weekend in Latvia, February 12–14, 2027, with Elena Sergienko and Sergiy Podbolotnyy. Six workshops, milonga with show, and registration.",
    breadcrumbs: "Breadcrumb navigation",
    posterAlt: "Tango Weekend poster featuring Elena Sergienko and Sergiy Podbolotnyy",
    details: "Event details",
    facebookEvent: "View event on Facebook",
    viewProgramme: "Programme",
    backToTop: "Back to top",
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
    artistSubtitle: "Jeļena Sergienko un Sergejs Podbolotnijs",
    firstTime: "Pirmo reizi kopā Latvijā.",
    eventDescription: "Jeļena Sergienko un Sergejs Podbolotnijs pirmo reizi kopā Latvijā.",
    eventTitle: "Tango Weekend 2027: Jeļena Sergienko un Sergejs Podbolotnijs",
    eventMetaDescription: "Tango Weekend Latvijā, 2027. gada 12.–14. februārī, ar Jeļenu Sergienko un Sergeju Podbolotniju. Sešas nodarbības, milonga ar šovu un reģistrācija.",
    breadcrumbs: "Lapas atrašanās vieta",
    posterAlt: "Tango Weekend afiša. Jeļena Sergienko un Sergejs Podbolotnijs.",
    details: "Par pasākumu",
    facebookEvent: "Atvērt pasākumu Facebook",
    viewProgramme: "Programma",
    backToTop: "Uz augšu",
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
    eventTitle: "Танго-уикенд 2027: Елена Сергиенко и Сергей Подболотный",
    eventMetaDescription: "Танго-уикенд в Латвии 12–14 февраля 2027 с Еленой Сергиенко и Сергеем Подболотным. Шесть уроков, милонга с шоу и регистрация.",
    breadcrumbs: "Навигационная цепочка",
    posterAlt: "Афиша Tango Weekend с Еленой Сергиенко и Сергеем Подболотным",
    details: "О событии",
    facebookEvent: "Открыть событие в Facebook",
    viewProgramme: "Программа",
    backToTop: "Наверх",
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
const locales = { lv: "lv_LV", en: "en_GB", ru: "ru_RU" };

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
  if (page === "archive") {
    return { title: `${content.archive} | ${brand}`, description: content.archiveDescription };
  }

  const title = page === "event" ? `${content.eventTitle} | ${brand}` : `${brand} | ${content.homeTitle}`;
  const description = page === "event" ? content.eventMetaDescription : content.homeDescription;
  const organizationId = `${domain}#organization`;
  const websiteId = `${domain}#website`;
  const webpageId = `${url}#webpage`;
  const webpage = {
    "@type": page === "home" ? "CollectionPage" : "WebPage",
    "@id": webpageId,
    name: title,
    description,
    url,
    inLanguage: language,
    isPartOf: { "@id": websiteId },
    primaryImageOfPage: { "@type": "ImageObject", url: `${domain}${poster}.jpg`, width: 1734, height: 907 },
  };
  const graph = [
    { "@type": "Organization", "@id": organizationId, name: brand, url: domain },
    {
      "@type": "WebSite", "@id": websiteId, name: brand, url: domain,
      inLanguage: Object.keys(languageNames), publisher: { "@id": organizationId },
    },
    webpage,
  ];
  if (page === "event") {
    const details = februaryEvent.translations[language];
    const eventId = `${domain}${february}#event`;
    webpage.mainEntity = { "@id": eventId };
    webpage.breadcrumb = { "@id": `${url}#breadcrumb` };
    graph.push(
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: content.upcoming, item: domain + route("home", language) },
          { "@type": "ListItem", position: 2, name: "Tango Weekend", item: url },
        ],
      },
      {
        "@type": "DanceEvent",
        "@id": eventId,
        name: "Tango Weekend",
        description,
        url,
        mainEntityOfPage: { "@id": webpageId },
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
        organizer: { "@id": organizationId },
        sameAs: februaryFacebookUrl,
        offers: februaryEvent.prices.flatMap((price, index) => [["full", details.fullPass], ["single", details.singleClass]].map(([type, label]) => ({
          "@type": "Offer",
          name: `${details.priceNames[index]} — ${label}`,
          url: februaryRegistrationUrl,
          price: price[type],
          priceCurrency: "EUR",
          priceValidUntil: price.until,
          ...(price.from ? { validFrom: price.from } : {}),
        }))),
      },
    );
  }
  return { title, description, schema: { "@context": "https://schema.org", "@graph": graph } };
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

function eventDetails(language, content) {
  const details = februaryEvent.translations[language];
  const programme = februaryEvent.days.map((day, index) => {
    const workshops = day.workshops.map(({ number, start, end }) => {
      const workshop = details.workshops[number - 1];
      return `              <li>
                <details class="workshop-details">
                  <summary>
                    <span class="workshop-time"><time datetime="${day.date}T${start}">${start}</time>–<time datetime="${day.date}T${end}">${end}</time></span>
                    <span class="workshop-title">${escapeHtml(workshop.title)}</span>
                    <span class="workshop-toggle" aria-hidden="true"></span>
                  </summary>
                  <p>${escapeHtml(workshop.description)}</p>
                </details>
              </li>`;
    }).join("\n");
    const milonga = day.milonga ? `
          <section class="milonga-note" aria-labelledby="milonga-title">
            <h4 id="milonga-title">${escapeHtml(details.milongaTitle)}</h4>
          </section>` : "";
    return `        <div class="programme-day">
          <h3><time datetime="${day.date}">${escapeHtml(details.dayNames[index])}</time></h3>
          <div>
            <ol class="workshop-list" start="${day.workshops[0].number}">
${workshops}
            </ol>
          </div>${milonga}
        </div>`;
  }).join("\n");
  const currency = new Intl.NumberFormat(language, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const priceHeaders = februaryEvent.prices.map((_, index) => `                <th scope="col">${escapeHtml(details.priceNames[index])}<span class="price-dates">${escapeHtml(details.priceDates[index])}</span></th>`).join("\n");
  const prices = [["full", details.fullPass], ["single", details.singleClass]].map(([type, label]) => `              <tr>
                <th scope="row">${escapeHtml(label)}</th>
${februaryEvent.prices.map((price) => `                <td>${currency.format(price[type])}</td>`).join("\n")}
              </tr>`).join("\n");
  const priceCards = februaryEvent.prices.map((price, index) => `          <article class="price-card" aria-labelledby="price-tier-${index}">
            <h3 id="price-tier-${index}">${escapeHtml(details.priceNames[index])}</h3>
            <p class="price-dates">${escapeHtml(details.priceDates[index])}</p>
            <dl>
              <dt>${escapeHtml(details.fullPass)}</dt>
              <dd>${currency.format(price.full)}</dd>
              <dt>${escapeHtml(details.singleClass)}</dt>
              <dd>${currency.format(price.single)}</dd>
            </dl>
          </article>`).join("\n");
  const videos = februaryEvent.videos.map((url, index) => `          <li><a href="${url}">${escapeHtml(details.videoLabels[index])} <span aria-hidden="true">↗</span></a></li>`).join("\n");

  return `      <section class="event-section" id="booking" aria-labelledby="booking-title" tabindex="-1">
        <h2 id="booking-title">${escapeHtml(details.bookingTitle)}</h2>
        <h3>${escapeHtml(details.venueTitle)}</h3>
        <p class="event-prose">${escapeHtml(details.venue)}</p>
        <h3>${escapeHtml(details.bookingHeading)}</h3>
        <p class="event-prose">${escapeHtml(details.bookingNote)}</p>
        <div class="event-actions">
          <a class="button" href="${februaryRegistrationUrl}">${escapeHtml(details.registrationAction)}</a>
          <a class="button button-secondary" href="${februaryFacebookUrl}">${escapeHtml(details.bookingAction)}</a>
        </div>
      </section>

      <section class="event-section" aria-labelledby="about-title">
        <h2 id="about-title">${escapeHtml(details.aboutTitle)}</h2>
        <p class="event-prose">${escapeHtml(details.introduction)}</p>
        <h3>${escapeHtml(details.videosTitle)}</h3>
        <ul class="video-links">
${videos}
        </ul>
      </section>

      <section class="event-section" id="programme" aria-labelledby="programme-title" tabindex="-1">
        <h2 id="programme-title">${escapeHtml(details.programmeTitle)}</h2>
${programme}
      </section>

      <section class="event-section" id="prices" aria-labelledby="prices-title" tabindex="-1">
        <h2 id="prices-title">${escapeHtml(details.pricingTitle)}</h2>
        <div class="price-table-scroll" role="region" aria-labelledby="prices-title" tabindex="0">
          <table class="price-table" aria-labelledby="prices-title">
            <thead>
              <tr>
                <th scope="col">${escapeHtml(details.bookingPeriod)}</th>
${priceHeaders}
              </tr>
            </thead>
            <tbody>
${prices}
            </tbody>
          </table>
        </div>
        <div class="price-cards">
${priceCards}
        </div>
        <p class="event-prose event-follow-up">${escapeHtml(details.bookingNote)}</p>
        <div class="event-actions">
          <a class="button" href="${februaryRegistrationUrl}">${escapeHtml(details.registrationAction)}</a>
          <a class="button button-secondary" href="${februaryFacebookUrl}">${escapeHtml(details.bookingAction)}</a>
          <a class="button button-secondary" href="#top">${content.backToTop} <span aria-hidden="true">↑</span></a>
        </div>
      </section>`;
}

function mainContent(page, content, link, asset, language) {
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
    const details = februaryEvent.translations[language];
    const currency = new Intl.NumberFormat(language, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
    const workshopCount = februaryEvent.days.reduce((total, day) => total + day.workshops.length, 0);
    const startingPrice = Math.min(...februaryEvent.prices.map((price) => price.full));
    return `    <main class="frame event-page" id="main">
      <nav class="event-breadcrumbs" aria-label="${escapeHtml(content.breadcrumbs)}">
        <ol>
          <li><a href="${link("home")}">${content.upcoming}</a></li>
          <li><span aria-hidden="true">/</span><span aria-current="page">Tango Weekend</span></li>
        </ol>
      </nav>
      <div class="intro">
        <p class="label">${content.country} · ${dates}</p>
        <h1>Tango Weekend</h1>
        <p class="subtitle">${escapeHtml(content.artistSubtitle)}</p>
        <p class="event-description">${content.firstTime}</p>
        <ul class="event-facts" aria-label="${escapeHtml(details.quickFacts)}">
          <li>${escapeHtml(details.workshopCount.replace("{count}", String(workshopCount)))}</li>
          <li>${dates}</li>
          <li>${escapeHtml(details.summaryVenue)}</li>
          <li><a href="#prices">${escapeHtml(details.fullPassFrom.replace("{price}", currency.format(startingPrice)))}</a></li>
        </ul>
        <div class="event-actions">
          <a class="button" href="${februaryRegistrationUrl}">${escapeHtml(details.registrationAction)}</a>
          <a class="button button-secondary" href="#programme">${content.viewProgramme} <span aria-hidden="true">↓</span></a>
          <a class="button button-secondary" href="#prices">${escapeHtml(details.viewPrices)} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      ${posterImage(content, asset, "(max-width: 1320px) calc(100vw - 32px), 1220px")}
${eventDetails(language, content)}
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
  const link = (target, code = language) => {
    const directory = relative(path || ".", route(target, code) || ".");
    return directory ? `${directory}/` : "./";
  };
  const { title, description, schema } = pageData(page, content, url, language);
  const seo = schema ? `    <link rel="canonical" href="${url}" />
${alternateLinks(page)}
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${brand}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="${locales[language]}" />
${Object.entries(locales).filter(([code]) => code !== language).map(([, locale]) => `    <meta property="og:locale:alternate" content="${locale}" />`).join("\n")}
    <meta property="og:image" content="${domain}${poster}.jpg" />
    <meta property="og:image:alt" content="${escapeHtml(content.posterAlt)}" />
    <meta property="og:image:width" content="1734" />
    <meta property="og:image:height" content="907" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${domain}${poster}.jpg" />
    <meta name="twitter:image:alt" content="${escapeHtml(content.posterAlt)}" />
    <script type="application/ld+json">
${JSON.stringify(schema, null, 2).replaceAll("<", "\\u003c").replace(/^/gm, "      ")}
    </script>` : '    <meta name="robots" content="noindex, noimageindex" />';

  return `<!doctype html>
<!-- Generated by scripts/generate-pages.mjs. -->
<html lang="${language}"${page === "event" ? ' class="event-document"' : ""}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#170e13" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
${seo}
    <link rel="icon" href="${asset("assets/favicon.svg")}" type="image/svg+xml" />
    <link rel="stylesheet" href="${asset("styles.css")}" />${page === "event" ? `
    <link rel="stylesheet" href="${asset("scroll-unicorn.css")}" />
    <script src="${asset("scroll-unicorn.js")}" defer></script>` : ""}
  </head>
  <body${page === "event" ? ' id="top" tabindex="-1"' : ""}>
${header(page, language, content, link, asset)}

${mainContent(page, content, link, asset, language)}${page === "event" ? `

    <div class="scroll-unicorn" aria-hidden="true">
      <div class="scroll-unicorn-racer">
        <span class="unicorn-trail"></span>
        ${unicornSvg}
      </div>
    </div>` : ""}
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
