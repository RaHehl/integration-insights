// Sidebar panel: which integration keeps the event loop busy, and where.
// Plain custom element, no build step. Home Assistant sets `hass`, `narrow`
// and `panel` on it.

const WINDOWS = [5, 15, 60];
const MENU_ICON =
  "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";

// Panel texts follow the language of Home Assistant. Finding texts come
// translated from the backend. A key missing in a language falls back to
// English. "{name}" is replaced by the value passed for it. Column labels
// carry a short form for phones after "|".
const STRINGS = {
  en: {
    menu: "Menu",
    minutes: "{minutes} min",
    view: "View",
    time_window: "Time window",
    view_overview: "Overview",
    view_cpu: "CPU",
    view_states: "States",
    view_logs: "Logs",
    view_memory: "Memory",
    download_report: "Download report",
    take_snapshot: "Take snapshot",
    taking_snapshot: "Taking snapshot…",
    loading: "Loading…",
    none: "none",
    per_min: "{value} per min",
    kib_per_min: "{value} KiB per min",
    ms_per_min: "{value} ms/min",
    mib: "{value} MiB",
    window: "Window",
    col_integration: "Integration",
    // CPU
    event_loop_cpu: "Event loop CPU",
    of_one_core: "{value} of one core",
    event_loop_busy: "Event loop busy",
    event_loop_busy_sub: "wall time, includes waits for the GIL or blocking calls",
    background_cpu: "Background CPU",
    background_cpu_sub: "executor {executor} · threads {threads}",
    samples: "{count} samples",
    measuring_costs: "Measuring costs",
    measuring_costs_sub: "sampling {sampling} · timing {timing} · own work {own}",
    sampler: "Sampler",
    sampler_problems: "{count} problems",
    sampler_ok: "OK",
    sampler_sub: "lost {lost} · errors {errors} · slowdowns {slowdowns}",
    no_samples: "No samples yet. The loop has been idle.",
    few_samples: "few samples",
    few_samples_title: "Fewer than 20 samples: the number is rough",
    col_loop: "Loop ms/min|Loop",
    col_background: "Background|Bg.",
    col_core: "of a core|Core",
    col_samples: "Samples",
    cpu_footer:
      "CPU time on the event loop, sampled every {interval} ms of loop CPU. Callbacks, executor jobs " +
      "and threads are measured exactly. Updated {time}",
    // States
    changes: "Changes",
    changes_sub: "the state changed. Recorded, sent to the dashboard and every listener",
    attributes_only: "Attributes only",
    attributes_only_sub: "same state, other attributes. Costs as much as a change",
    repeated: "Repeated",
    repeated_sub: "nothing changed. Cheap, only the last reported time moves",
    changed_attributes: "Changed attributes",
    changed_attributes_sub: "serialized for the recorder and sent to dashboards on each change",
    busiest: "Busiest",
    writes_per_min: "{value} writes per min",
    no_state_writes_yet: "no state writes yet",
    counted_at_bus: "counted at the event bus, exactly",
    no_state_writes_window_yet: "No state writes in this window yet.",
    col_changes: "Changes|Chg.",
    col_attributes: "Attributes|Attr.",
    col_repeated: "Repeated|Rep.",
    states_footer:
      "State writes per minute, counted exactly at the event bus. Changes and attribute-only changes " +
      "reach the recorder, the dashboard and every automation that watches the entity. Repeated " +
      "writes do not. Updated {time}",
    no_state_writes_window: "No state writes in this window.",
    changed_attributes_heading: "Changed attributes, {value} KiB per minute",
    writes_summary:
      "{writes} writes per minute: {changes} changes, {attributes} changed only attributes, " +
      "{repeated} repeated.",
    most_changes: "Most changes",
    // Logs
    warnings: "Warnings",
    warnings_sub: "a steady stream hides the messages that matter",
    errors: "Errors",
    errors_sub: "errors and critical messages",
    debug: "Debug",
    debug_sub: "only logged while debug logging is on. Info: {value} per min",
    saved_files: "Saved files",
    not_counted: "not counted",
    saved_files_sub: "{value} KiB per min, every save replaces a whole file",
    not_this_version: "not on this version of Home Assistant",
    counted_where: "counted where they happen, exactly",
    col_log: "Log",
    col_warnings: "Warnings|Warn.",
    col_errors: "Errors|Err.",
    col_debug: "Debug",
    no_log_lines: "No warnings, errors or debug lines in this window.",
    col_saves: "Saves",
    col_kib: "KiB",
    no_files_saved: "No files saved in this window.",
    files_not_counted: "Saved files are not counted on this version of Home Assistant.",
    logs_footer:
      "Per minute. Log records are counted by logger as they reach Home Assistant's log, files when " +
      "they are saved through Home Assistant's storage helper. Registry updates are changes to entries " +
      "of the entity and device registry. Updated {time}",
    registry_updates: "Registry updates",
    registry_updates_sub: "changes to entity and device entries, such as a name or a unit",
    col_updates: "Updates|Upd.",
    no_registry_updates: "No registry updates in this window.",
    registry_changed_most: "What changed most",
    registry_summary: "{updates} updates per minute, {saves} saves of the registry per minute.",
    loggers_most: "Loggers with the most warnings and errors",
    files_saved_most: "Files saved most",
    nothing_window: "Nothing in this window.",
    log_summary:
      "{warnings} warnings, {errors} errors, {debug} debug and {info} info lines per min",
    log_summary_oversized:
      ". {count} of the warnings are the recorder's, about attributes it cannot store",
    // Names
    core_name: "Home Assistant core and unassigned work",
    owner_library: "Library {name}",
    owner_core: "Core: {name}",
    owner_core_code: "Home Assistant core code",
    owner_python: "Python standard library",
    owner_shared: "Shared strings and bytes",
    // Overview
    still_measuring: "Still measuring",
    nothing_unusual: "Nothing unusual in the last {minutes} minutes",
    problems_found_one: "{count} problem found",
    problems_found: "{count} problems found",
    more_worth_a_look: ", {count} more worth a look",
    worth_a_look_one: "{count} thing worth a look",
    worth_a_look: "{count} things worth a look",
    checked_loop: "time on the event loop",
    checked_background: "background threads and jobs",
    checked_states: "state writes",
    checked_logs: "logs",
    checked_files: "saved files",
    checked_registry: "registry updates",
    checked_memory: "memory snapshots",
    list_separator: ", ",
    list_last: "{items} and {last}",
    checked: "Checked: {list}.",
    details_for_developers: "Details for developers",
    copy_report: "Copy report for the developer",
    show_details: "Show details",
    overview_footer:
      "Findings use the same numbers as the other views. Two snapshots under Memory add a check for leaks.",
    // Memory
    no_snapshot:
      "No snapshot yet. A snapshot walks the Python heap once and splits it into what each integration " +
      "holds, its code and the parts of Home Assistant core. Take two some time apart to see what grows.",
    of_resident: "{percent} % of resident",
    compared_with: "compared with {time}",
    first_snapshot: "first snapshot, take another one to compare",
    resident_memory: "Resident memory",
    integrations: "Integrations",
    libraries: "Libraries",
    ha_core: "Home Assistant core",
    outside_python: "Outside Python objects",
    outside_python_sub: "interpreter, native code, allocator",
    snapshot: "Snapshot",
    snapshot_sub: "{since} · walk {ms} ms",
    memory_detail:
      "Data {data} KiB · code {code} KiB · not reached from a root {unreached} KiB · " +
      "dispatcher connections {dispatcher}",
    col_owner: "Owner",
    col_data_kib: "Data KiB",
    col_listeners: "Listeners",
    col_timers: "Timers",
    col_tasks: "Tasks",
    memory_footer:
      "Every Python object is counted once, for the first owner that holds it. Integrations come first, " +
      "through their config entries, hass.data and entities. Then code per module, then Home Assistant " +
      'core. Sizes are shallow, so memory held by native code shows only in "Outside Python objects".',
    // Integration details
    no_data: "No data in this window.",
    core_note:
      "Home Assistant itself, plus work that no single integration can be blamed for, such as a library " +
      "several integrations share or a protocol implemented in compiled code.",
    via_library: "{value} ms/min of this ran in libraries that only this integration uses.",
    via_context:
      "{value} ms/min of this is core and shared library code that ran for one of this integration's " +
      "config entries, such as parsing its HTTP responses.",
    state_writes: "State writes",
    changed_attributes_size: " Changed attributes: {value} KiB per minute.",
    most_changes_inline: " Most changes:",
    log: "Log",
    saves_summary: "{saves} saves per minute, {kib} KiB per minute.",
    stall: "Event loop stood still",
    stall_text: "{ms} ms at a stretch, ended {time}. Running at that moment: {function}.",
    callbacks: "Event loop callbacks",
    callbacks_text:
      "{wall} ms/min of wall time on the event loop, measured exactly, {count} callbacks per minute. " +
      "Longest: {longest} ms at {time} in {function}.",
    executor: "Executor jobs",
    executor_text: "{cpu} ms/min CPU, {wall} ms/min of worker time, {jobs} jobs per minute.",
    threads: "Threads",
    hot_spots: "Hot spots",
    line: "line {line} · {value}",
    devices: "Devices",
    entities: "Entities",
    triggered_by: "Triggered by",
    config_entries: "Config entries",
    stack: "Stack {number} · {value} ms/min",
    stacks: "Stacks, innermost first",
    copy_as_text: "Copy as text",
    copied: "Copied",
    copy_failed: "Copy failed",
  },
  nl: {
    menu: "Menu",
    minutes: "{minutes} min",
    view: "Weergave",
    time_window: "Tijdvenster",
    view_overview: "Overzicht",
    view_cpu: "CPU",
    view_states: "Statussen",
    view_logs: "Logs",
    view_memory: "Geheugen",
    download_report: "Rapport downloaden",
    take_snapshot: "Momentopname maken",
    taking_snapshot: "Momentopname wordt gemaakt…",
    loading: "Laden…",
    none: "geen",
    per_min: "{value} per min",
    kib_per_min: "{value} KiB per min",
    ms_per_min: "{value} ms/min",
    mib: "{value} MiB",
    window: "Venster",
    col_integration: "Integratie",
    // CPU
    event_loop_cpu: "CPU gebeurtenislus",
    of_one_core: "{value} van één kern",
    event_loop_busy: "Gebeurtenislus bezig",
    event_loop_busy_sub: "kloktijd, inclusief wachten op de GIL of op blokkerende aanroepen",
    background_cpu: "CPU op de achtergrond",
    background_cpu_sub: "executor {executor} · threads {threads}",
    samples: "{count} metingen",
    measuring_costs: "Kosten van het meten",
    measuring_costs_sub: "steekproeven {sampling} · tijdmeting {timing} · eigen werk {own}",
    sampler: "Sampler",
    sampler_problems: "Problemen: {count}",
    sampler_ok: "OK",
    sampler_sub: "verloren {lost} · fouten {errors} · vertragingen {slowdowns}",
    no_samples: "Nog geen metingen. De lus heeft niets gedaan.",
    few_samples: "weinig metingen",
    few_samples_title: "Minder dan 20 metingen: het getal is een ruwe schatting",
    col_loop: "Lus ms/min|Lus",
    col_background: "Achtergrond|Achtergr.",
    col_core: "van een kern|Kern",
    col_samples: "Metingen",
    cpu_footer:
      "CPU-tijd op de gebeurtenislus, gemeten na elke {interval} ms CPU-tijd van de lus. Callbacks, " +
      "executor-taken en threads worden exact gemeten. Bijgewerkt {time}",
    // States
    changes: "Wijzigingen",
    changes_sub: "de status is veranderd. Vastgelegd, naar het dashboard en naar elke listener gestuurd",
    attributes_only: "Alleen attributen",
    attributes_only_sub: "zelfde status, andere attributen. Kost evenveel als een wijziging",
    repeated: "Herhaald",
    repeated_sub: "niets veranderd. Goedkoop, alleen de laatst gemelde tijd schuift op",
    changed_attributes: "Gewijzigde attributen",
    changed_attributes_sub: "geserialiseerd voor de recorder en bij elke wijziging naar dashboards gestuurd",
    busiest: "Drukste",
    writes_per_min: "{value} statusupdates per min",
    no_state_writes_yet: "nog geen statusupdates",
    counted_at_bus: "exact geteld op de gebeurtenisbus",
    no_state_writes_window_yet: "Nog geen statusupdates in dit venster.",
    col_changes: "Wijzigingen|Wijz.",
    col_attributes: "Attributen|Attr.",
    col_repeated: "Herhaald|Herh.",
    states_footer:
      "Statusupdates per minuut, exact geteld op de gebeurtenisbus. Wijzigingen en wijzigingen van " +
      "alleen attributen bereiken de recorder, het dashboard en elke automatisering die de entiteit " +
      "volgt. Herhaalde statusupdates niet. Bijgewerkt {time}",
    no_state_writes_window: "Geen statusupdates in dit venster.",
    changed_attributes_heading: "Gewijzigde attributen, {value} KiB per minuut",
    writes_summary:
      "{writes} statusupdates per minuut: {changes} wijzigingen, {attributes} met alleen andere " +
      "attributen, {repeated} herhaald.",
    most_changes: "Meeste wijzigingen",
    // Logs
    warnings: "Waarschuwingen",
    warnings_sub: "een gestage stroom verbergt de berichten die ertoe doen",
    errors: "Fouten",
    errors_sub: "fouten en kritieke berichten",
    debug: "Debug",
    debug_sub: "alleen gelogd als debuglogging aanstaat. Info: {value} per min",
    saved_files: "Opgeslagen bestanden",
    not_counted: "niet geteld",
    saved_files_sub: "{value} KiB per min, elke keer opslaan vervangt een heel bestand",
    not_this_version: "niet in deze versie van Home Assistant",
    counted_where: "exact geteld waar ze ontstaan",
    col_log: "Log",
    col_warnings: "Waarschuwingen|Waarsch.",
    col_errors: "Fouten",
    col_debug: "Debug",
    no_log_lines: "Geen waarschuwingen, fouten of debugregels in dit venster.",
    col_saves: "Opgeslagen|Opsl.",
    col_kib: "KiB",
    no_files_saved: "Geen bestanden opgeslagen in dit venster.",
    files_not_counted: "Opgeslagen bestanden worden in deze versie van Home Assistant niet geteld.",
    logs_footer:
      "Per minuut. Logregels worden per logger geteld zodra ze het log van Home Assistant bereiken, " +
      "bestanden zodra ze via de opslaghulp van Home Assistant worden opgeslagen. Registerwijzigingen zijn " +
      "wijzigingen in items van het entiteiten- en apparatenregister. Bijgewerkt {time}",
    registry_updates: "Registerwijzigingen",
    registry_updates_sub: "wijzigingen in entiteiten en apparaten, zoals een naam of eenheid",
    col_updates: "Wijzigingen|Wijz.",
    no_registry_updates: "Geen registerwijzigingen in dit venster.",
    registry_changed_most: "Wat het vaakst veranderde",
    registry_summary: "{updates} wijzigingen per minuut, het register {saves} keer per minuut opgeslagen.",
    loggers_most: "Loggers met de meeste waarschuwingen en fouten",
    files_saved_most: "Vaakst opgeslagen bestanden",
    nothing_window: "Niets in dit venster.",
    log_summary:
      "{warnings} waarschuwingen, {errors} fouten, {debug} debugregels en {info} inforegels per min",
    log_summary_oversized:
      ". {count} van de waarschuwingen komen van de recorder, over attributen die hij niet kan opslaan",
    // Names
    core_name: "Home Assistant-kern en niet-toegewezen werk",
    owner_library: "Bibliotheek {name}",
    owner_core: "Kern: {name}",
    owner_core_code: "Code van de Home Assistant-kern",
    owner_python: "Python-standaardbibliotheek",
    owner_shared: "Gedeelde strings en bytes",
    // Overview
    still_measuring: "Nog aan het meten",
    nothing_unusual: "Niets ongewoons in de laatste {minutes} minuten",
    problems_found_one: "{count} probleem gevonden",
    problems_found: "{count} problemen gevonden",
    more_worth_a_look: ", nog {count} om naar te kijken",
    worth_a_look_one: "{count} punt om naar te kijken",
    worth_a_look: "{count} punten om naar te kijken",
    checked_loop: "tijd op de gebeurtenislus",
    checked_background: "threads en taken op de achtergrond",
    checked_states: "statusupdates",
    checked_logs: "logs",
    checked_files: "opgeslagen bestanden",
    checked_registry: "registerwijzigingen",
    checked_memory: "momentopnamen van het geheugen",
    list_separator: ", ",
    list_last: "{items} en {last}",
    checked: "Gecontroleerd: {list}.",
    details_for_developers: "Details voor ontwikkelaars",
    copy_report: "Rapport voor de ontwikkelaar kopiëren",
    show_details: "Details tonen",
    overview_footer:
      "Bevindingen gebruiken dezelfde getallen als de andere weergaven. Twee momentopnamen onder " +
      "Geheugen voegen een controle op lekken toe.",
    // Memory
    no_snapshot:
      "Nog geen momentopname. Een momentopname loopt één keer door de Python-heap en verdeelt die over " +
      "wat elke integratie vasthoudt, haar code en de onderdelen van de Home Assistant-kern. Maak er " +
      "twee met wat tijd ertussen om te zien wat groeit.",
    of_resident: "{percent} % van het residente geheugen",
    compared_with: "vergeleken met {time}",
    first_snapshot: "eerste momentopname, maak er nog een om te vergelijken",
    resident_memory: "Resident geheugen",
    integrations: "Integraties",
    libraries: "Bibliotheken",
    ha_core: "Home Assistant-kern",
    outside_python: "Buiten Python-objecten",
    outside_python_sub: "interpreter, native code, allocator",
    snapshot: "Momentopname",
    snapshot_sub: "{since} · doorlopen in {ms} ms",
    memory_detail:
      "Data {data} KiB · code {code} KiB · niet bereikbaar vanaf een root {unreached} KiB · " +
      "dispatcher-verbindingen {dispatcher}",
    col_owner: "Eigenaar",
    col_data_kib: "Data KiB",
    col_listeners: "Listeners",
    col_timers: "Timers",
    col_tasks: "Taken",
    memory_footer:
      "Elk Python-object wordt één keer geteld, bij de eerste eigenaar die het vasthoudt. Eerst de " +
      "integraties, via hun configuratie-items, hass.data en entiteiten. Dan code per module, dan de " +
      "Home Assistant-kern. Groottes zijn ondiep, dus geheugen van native code zie je alleen bij " +
      '"Buiten Python-objecten".',
    // Integration details
    no_data: "Geen gegevens in dit venster.",
    core_note:
      "Home Assistant zelf, plus werk dat niet aan één integratie toe te schrijven is, zoals een " +
      "bibliotheek die meerdere integraties delen of een protocol dat in gecompileerde code is gebouwd.",
    via_library: "{value} ms/min hiervan liep in bibliotheken die alleen deze integratie gebruikt.",
    via_context:
      "{value} ms/min hiervan is code van de kern en van gedeelde bibliotheken die liep voor een van de " +
      "configuratie-items van deze integratie, zoals het verwerken van haar HTTP-antwoorden.",
    state_writes: "Statusupdates",
    changed_attributes_size: " Gewijzigde attributen: {value} KiB per minuut.",
    most_changes_inline: " Meeste wijzigingen:",
    log: "Log",
    saves_summary: "{saves} keer opgeslagen per minuut, {kib} KiB per minuut.",
    stall: "Gebeurtenislus stond stil",
    stall_text: "{ms} ms aan één stuk, geëindigd om {time}. Op dat moment actief: {function}.",
    callbacks: "Callbacks op de gebeurtenislus",
    callbacks_text:
      "{wall} ms/min kloktijd op de gebeurtenislus, exact gemeten, {count} callbacks per minuut. " +
      "Langste: {longest} ms om {time} in {function}.",
    executor: "Executor-taken",
    executor_text: "{cpu} ms/min CPU, {wall} ms/min werktijd van workers, {jobs} taken per minuut.",
    threads: "Threads",
    hot_spots: "Hotspots",
    line: "regel {line} · {value}",
    devices: "Apparaten",
    entities: "Entiteiten",
    triggered_by: "Getriggerd door",
    config_entries: "Configuratie-items",
    stack: "Stack {number} · {value} ms/min",
    stacks: "Stacks, binnenste eerst",
    copy_as_text: "Kopiëren als tekst",
    copied: "Gekopieerd",
    copy_failed: "Kopiëren mislukt",
  },
};

// Set from hass: the key into STRINGS, and the locale numbers and times use.
let LANG = "en";
let LOCALE;

// "nl-BE" and "nl" both read Dutch; a language without texts reads English.
const pickLanguage = (language) => {
  const base = String(language || "en").toLowerCase().split(/[-_]/)[0];
  return Object.prototype.hasOwnProperty.call(STRINGS, base) ? base : "en";
};

// A language tag the browser cannot format falls back to its own default.
const formatLocale = (language) => {
  try {
    return language ? Intl.getCanonicalLocales(language)[0] : undefined;
  } catch (_err) {
    return undefined;
  }
};

const t = (key, vars = {}, lang = LANG) => {
  const text = STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
};

// "a, b and c" in the panel language
const joinList = (items) =>
  items.length > 1
    ? t("list_last", { items: items.slice(0, -1).join(t("list_separator")), last: items.at(-1) })
    : items.join("");

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

// Finding texts come from the translations: paragraphs, "- " lists and links,
// escaped first. Links go to http(s) or to a page of Home Assistant.
const renderText = (text) =>
  String(text)
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split("\n");
      const inline = (line) =>
        escapeHtml(line).replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/(?!\/))[^)\s]*)\)/g, (_m, label, href) =>
          href.startsWith("/")
            ? `<a href="${href}" data-action="navigate" data-value="${href}">${label}</a>`
            : `<a href="${href}" target="_blank" rel="noreferrer">${label}</a>`
        );
      if (lines.every((line) => line.startsWith("- "))) {
        return `<ul>${lines.map((line) => `<li>${inline(line.slice(2))}</li>`).join("")}</ul>`;
      }
      const [first, ...rest] = lines;
      const list = rest.filter((line) => line.startsWith("- "));
      if (list.length && list.length === rest.length) {
        return `<p>${inline(first)}</p><ul>${list.map((line) => `<li>${inline(line.slice(2))}</li>`).join("")}</ul>`;
      }
      return `<p>${lines.map(inline).join("<br>")}</p>`;
    })
    .join("");

const plainText = (text) => String(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)");
// Findings answer one question and get one window: long enough to hold, short enough to be today's.
const FINDINGS_MINUTES = 15;
const FOCUSABLE = "a, button, summary, [tabindex]";
const localTime = (epoch) => (epoch ? new Date(epoch * 1000).toLocaleTimeString(LOCALE) : "");
const isoTime = (epoch) => (epoch ? new Date(epoch * 1000).toISOString() : "");

// Decimals keep the rounding of toFixed and only take the separator of the
// locale, so "2.5" reads "2,5" in Dutch and stays "2.5" in English.
const separators = new Map();
const decimalSeparator = (locale) => {
  if (!separators.has(locale)) {
    const part = new Intl.NumberFormat(locale).formatToParts(1.5).find((p) => p.type === "decimal");
    separators.set(locale, part ? part.value : ".");
  }
  return separators.get(locale);
};
const localDecimal = (text, locale) => {
  const separator = decimalSeparator(locale);
  return separator === "." ? text : text.replace(".", separator);
};
const fixed = (value, digits, locale = LOCALE) => localDecimal(value.toFixed(digits), locale);
// A number as the backend sent it, with the decimal separator of the locale
const plain = (value, locale = LOCALE) =>
  typeof value === "number" ? localDecimal(String(value), locale) : value;

const ms = (value, locale = LOCALE) =>
  value >= 10 ? Math.round(value).toLocaleString(locale) : fixed(value, 1, locale);

// Less than one in ten minutes still shows as more than nothing
const amount = (value, locale = LOCALE) =>
  !value ? "0" : value > 0 && value < 0.1 ? `<${fixed(0.1, 1, locale)}` : ms(value, locale);

// One sentence for an integration's log records, the same in every view
const logSummary = (lg, lang = LANG, locale = LOCALE) =>
  t(
    "log_summary",
    {
      warnings: amount(lg.warnings_per_min, locale),
      errors: amount(lg.errors_per_min, locale),
      debug: amount(lg.debug_per_min, locale),
      info: amount(lg.info_per_min, locale),
    },
    lang
  ) + (lg.oversized_per_min ? t("log_summary_oversized", { count: amount(lg.oversized_per_min, locale) }, lang) : "");

const registrySummary = (registry, lang = LANG, locale = LOCALE) =>
  t(
    "registry_summary",
    { updates: amount(registry.updates_per_min, locale), saves: amount(registry.saves_per_min, locale) },
    lang
  );

// A rate that may be missing: an empty cell is clearer than a zero
const rate = (value) => (value ? amount(value) : "");

// The Logs view keeps its rows open apart from the other views: "logs:hue"
const detailDomain = (key) => key.slice(key.indexOf(":") + 1);

// A column label with a short form for phones: "Attributes|Attr."
const sortLabel = (label) => {
  const [long, short] = label.split("|");
  return short ? `<span class="long">${long}</span><span class="short">${short}</span>` : long;
};

// Where "Show details" of a finding leads: the view and the row key prefix
const FINDING_VIEWS = {
  busy_states: ["states", ""],
  big_attributes: ["states", ""],
  noisy_logs: ["logs", "logs:"],
  debug_logging: ["logs", "logs:"],
  busy_storage: ["logs", "files:"],
  busy_registry: ["logs", "registry:"],
  growing_resources: ["memory", ""],
};

// ms of CPU per minute as percent of one core
const corePercent = (value, locale = LOCALE) => {
  const percent = value / 600;
  return `${fixed(percent, percent >= 1 ? 1 : 2, locale)} %`;
};

const STYLE = `
  :host {
    display: block;
    min-height: 100%;
    background: var(--primary-background-color);
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body, Roboto, sans-serif);
    --ii-mono: var(--ha-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);
    --ii-radius: var(--ha-card-border-radius, 12px);
    --ii-card: var(--ha-card-background, var(--card-background-color, #fff));
  }
  header {
    position: sticky;
    top: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 56px;
    padding: 0 12px 0 16px;
    background: var(--app-header-background-color, var(--primary-color));
    color: var(--app-header-text-color, var(--text-primary-color, #fff));
    border-bottom: var(--app-header-border-bottom, none);
  }
  header h1 {
    flex: 1;
    margin: 0;
    font-size: 20px;
    font-weight: 400;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .icon-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin-left: -8px;
    border: none;
    border-radius: 50%;
    background: none;
    color: inherit;
    cursor: pointer;
  }
  .icon-button svg { width: 24px; height: 24px; fill: currentColor; }
  .segmented {
    display: inline-flex;
    border: 1px solid currentColor;
    border-radius: 18px;
    overflow: hidden;
    opacity: 0.95;
  }
  .segmented button {
    padding: 6px 12px;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
  .segmented button[aria-pressed="true"] {
    background: rgba(255, 255, 255, 0.22);
    font-weight: 500;
  }
  button:focus-visible, summary:focus-visible, .row:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
  header button:focus-visible { outline-color: currentColor; }
  .header-button {
    padding: 7px 12px;
    border: 1px solid currentColor;
    border-radius: 18px;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
    white-space: nowrap;
  }
  main {
    max-width: 1100px;
    margin: 0 auto;
    padding: 16px;
    box-sizing: border-box;
  }
  .summary {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 12px;
    margin-bottom: 16px;
  }
  .tile {
    padding: 12px 16px;
    border-radius: var(--ii-radius);
    background: var(--ii-card);
    border: 1px solid var(--divider-color);
  }
  .tile .label { font-size: 13px; color: var(--secondary-text-color); }
  .tile .value { margin-top: 4px; font-size: 24px; font-variant-numeric: tabular-nums; }
  .tile .sub { margin-top: 2px; font-size: 13px; color: var(--secondary-text-color); }
  .tile.warn .value { color: var(--warning-color, #ffa600); }
  .card {
    border-radius: var(--ii-radius);
    background: var(--ii-card);
    border: 1px solid var(--divider-color);
    overflow: hidden;
  }
  .card-head {
    display: grid;
    grid-template-columns: 1fr 96px 110px 90px 70px;
    gap: 12px;
    padding: 10px 16px;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--secondary-text-color);
    border-bottom: 1px solid var(--divider-color);
  }
  .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  button.sort {
    background: none; border: 0; padding: 0; margin: 0; font: inherit; color: inherit;
    text-transform: inherit; letter-spacing: inherit; cursor: pointer; text-align: right;
    white-space: nowrap;
  }
  button.sort.active { color: var(--primary-text-color); }
  .card-head.mem, .row.mem { grid-template-columns: 1fr 100px 100px 84px 70px 60px; }
  .card-head.states, .row.states { grid-template-columns: 1fr 110px 110px 90px; }
  .card-head.files, .row.files { grid-template-columns: 1fr 110px 110px; }
  .delta { display: block; font-size: 12px; color: var(--secondary-text-color); }
  .delta.up { color: var(--error-color, #db4437); }
  .delta.down { color: var(--success-color, #43a047); }
  .row {
    display: grid;
    grid-template-columns: 1fr 96px 110px 90px 70px;
    gap: 12px;
    align-items: center;
    padding: 10px 16px;
    border-bottom: 1px solid var(--divider-color);
    cursor: pointer;
  }
  .row:hover { background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.04); }
  .row[aria-expanded="true"] { background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08); }
  .name { min-width: 0; }
  .name .title {
    display: flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .name .title > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .name .domain {
    font-size: 12px;
    color: var(--secondary-text-color);
    font-family: var(--ii-mono);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chev { flex: none; width: 16px; transition: transform 0.15s; color: var(--secondary-text-color); }
  .row[aria-expanded="true"] .chev { transform: rotate(90deg); }
  .bar {
    height: 6px;
    margin-top: 6px;
    border-radius: 3px;
    background: var(--primary-color);
    min-width: 2px;
  }
  .badge {
    flex: none;
    padding: 1px 6px;
    border-radius: 8px;
    font-size: 11px;
    color: var(--secondary-text-color);
    border: 1px solid var(--divider-color);
  }
  .detail {
    padding: 4px 16px 16px 38px;
    border-bottom: 1px solid var(--divider-color);
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.03);
  }
  .detail h3 {
    margin: 16px 0 6px;
    font-size: 13px;
    font-weight: 500;
    color: var(--secondary-text-color);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .note { margin: 12px 0 0; font-size: 14px; color: var(--secondary-text-color); }
  .spot {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 4px 12px;
    padding: 6px 0;
    border-top: 1px solid var(--divider-color);
  }
  .spot:first-of-type { border-top: none; }
  .code { font-family: var(--ii-mono); font-size: 13px; overflow-wrap: anywhere; }
  .lines { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 6px; }
  .chip {
    padding: 1px 8px;
    border-radius: 10px;
    font-family: var(--ii-mono);
    font-size: 12px;
    background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.06);
  }
  .chip { overflow-wrap: anywhere; max-width: 100%; }
  .pairs { display: flex; flex-wrap: wrap; gap: 6px; }
  .sort .short { display: none; }
  details { border-top: 1px solid var(--divider-color); }
  details:first-of-type { border-top: none; }
  summary { padding: 6px 0; cursor: pointer; font-size: 14px; }
  ol.frames {
    margin: 0 0 8px;
    padding-left: 24px;
    font-family: var(--ii-mono);
    font-size: 12px;
    line-height: 1.6;
    overflow-wrap: anywhere;
  }
  .actions { display: flex; gap: 8px; margin-top: 16px; }
  .actions.snapshot { justify-content: center; margin: 0; padding: 0 16px 24px; }
  .action {
    padding: 6px 14px;
    border: 1px solid var(--primary-color);
    border-radius: 16px;
    background: none;
    color: var(--primary-color);
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
  .message {
    padding: 32px 16px;
    text-align: center;
    color: var(--secondary-text-color);
  }
  .error { color: var(--error-color, #db4437); }
  .verdict {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
    padding: 16px;
    border-radius: var(--ii-radius);
    background: var(--ii-card);
    box-shadow: var(--ha-card-box-shadow, none);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .verdict .mark { font-size: 28px; line-height: 1; }
  .verdict .head { font-size: 18px; }
  .verdict .sub { margin-top: 2px; font-size: 13px; color: var(--secondary-text-color); }
  .verdict.ok .mark { color: var(--success-color, #43a047); }
  .verdict.info .mark { color: var(--secondary-text-color); }
  .verdict.notice .mark { color: var(--warning-color, #ffa600); }
  .verdict.problem .mark { color: var(--error-color, #db4437); }
  .finding {
    margin-bottom: 12px;
    padding: 16px;
    border-radius: var(--ii-radius);
    background: var(--ii-card);
    box-shadow: var(--ha-card-box-shadow, none);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-left: 4px solid var(--info-color, #039be5);
  }
  .finding.notice { border-left-color: var(--warning-color, #ffa600); }
  .finding.problem { border-left-color: var(--error-color, #db4437); }
  .finding h2 { margin: 0 0 8px; font-size: 16px; font-weight: 500; }
  .finding .text p { margin: 0 0 8px; }
  .finding .text ul { margin: 0 0 8px; padding-left: 20px; }
  .finding .text a { color: var(--primary-color); }
  .finding .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .finding .actions button {
    padding: 6px 14px;
    border: 1px solid var(--primary-color);
    border-radius: 16px;
    background: none;
    color: var(--primary-color);
    font: inherit;
    font-size: 14px;
    cursor: pointer;
  }
  .finding .text { overflow-wrap: anywhere; }
  .card-head > div { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .rough { display: none; margin-right: 2px; color: var(--secondary-text-color); }
  .finding details { margin-top: 10px; font-size: 13px; }
  .finding details ul { margin: 6px 0 0; padding-left: 20px; font-family: var(--ii-mono); word-break: break-word; }
  .footer { margin-top: 12px; font-size: 13px; color: var(--secondary-text-color); }
  @media (max-width: 600px) {
    main { padding: 12px; }
    .card-head, .row { grid-template-columns: 1fr 64px 76px 56px; gap: 8px; }
    .card-head.mem, .row.mem { grid-template-columns: 1fr 64px 64px 56px; }
    .card-head.states, .row.states { grid-template-columns: 1fr 56px 56px 56px; }
    .row.states .num, .row.files .num { font-size: 14px; }
    .sort .long { display: none; }
    .badge { display: none; }
    .rough { display: inline; }
    .sort .short { display: inline; }
    .card-head.files, .row.files { grid-template-columns: 1fr 56px 56px; }
    .col-wide { display: none; }
    .col-samples { display: none; }
    .detail { padding-left: 16px; }
    /* Four views and three windows do not fit one row: wrap, title goes */
    header { flex-wrap: wrap; padding: 8px 12px; gap: 8px; }
    .header-button { flex: 1 1 100%; margin: 0; }
    header h1 { display: none; }
    .segmented { display: flex; flex: 1 1 100%; }
    .segmented button { flex: 1; padding: 8px 4px; }
  }
  @media (max-width: 360px) {
    .card-head.cpu, .row.cpu { grid-template-columns: 1fr 64px 56px; }
    .card-head.states, .row.states { grid-template-columns: 1fr 48px 48px 48px; gap: 6px; }
    .card-head.files, .row.files { grid-template-columns: 1fr 52px 52px; gap: 6px; }
    .row.states .num, .row.files .num { font-size: 12px; }
    .col-bg { display: none; }
  }
`;

class IntegrationInsightsPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._minutes = 60;
    this._data = undefined;
    this._error = undefined;
    this._expanded = new Set();
    this._openStacks = new Set();
    this._details = new Map();
    this._view = "overview";
    this._sort = "cpu_ms_per_min";
    this._sortAscending = false;
    this._statesSort = "state_changes_per_min";
    this._statesAscending = false;
    this._logsSort = "log_warnings_per_min";
    this._logsAscending = false;
    this._filesSort = "store_writes_per_min";
    this._filesAscending = false;
    this._registrySort = "registry_updates_per_min";
    this._registryAscending = false;
    this._findings = undefined;
    this._memory = undefined;
    this._memExpanded = new Set();
    this._snapshotting = false;
    this._onClick = this._onClick.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);
    this._onToggle = this._onToggle.bind(this);
    this._onVisibility = this._onVisibility.bind(this);
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    const language = hass.locale?.language || hass.language;
    if (language !== this._language) {
      this._language = language;
      LANG = pickLanguage(language);
      LOCALE = formatLocale(language);
      if (!first) {
        this._render();
        if (this._view === "overview" && this._data) this._loadFindings();
      }
    }
    if (first && this.isConnected) this._subscribe();
  }

  set narrow(narrow) {
    if (this._narrow === narrow) return;
    this._narrow = narrow;
    this._render();
  }

  set panel(_panel) {}

  connectedCallback() {
    this.shadowRoot.addEventListener("click", this._onClick);
    this.shadowRoot.addEventListener("keydown", this._onKeyDown);
    this.shadowRoot.addEventListener("toggle", this._onToggle, true);
    document.addEventListener("visibilitychange", this._onVisibility);
    this._render();
    if (this._hass) this._subscribe();
  }

  disconnectedCallback() {
    this.shadowRoot.removeEventListener("click", this._onClick);
    this.shadowRoot.removeEventListener("keydown", this._onKeyDown);
    this.shadowRoot.removeEventListener("toggle", this._onToggle, true);
    document.removeEventListener("visibilitychange", this._onVisibility);
    this._unsubscribe();
  }

  // The server pushes the summary after every drain; nothing runs while the
  // panel is hidden or closed.
  _onVisibility() {
    if (document.hidden) this._unsubscribe();
    else this._subscribe();
  }

  async _subscribe() {
    if (!this._hass || this._token || document.hidden || this._view === "memory") return;
    const token = (this._token = {});
    try {
      const unsub = await this._hass.connection.subscribeMessage(
        (message) => this._onSummary(message),
        { type: "integration_insights/subscribe", minutes: this._minutes }
      );
      if (this._token !== token) unsub();
      else this._unsub = unsub;
    } catch (err) {
      if (this._token === token) this._token = undefined;
      this._error = err && err.message ? err.message : String(err);
      this._render();
    }
  }

  _unsubscribe() {
    this._token = undefined;
    if (this._unsub) {
      this._unsub();
      this._unsub = undefined;
    }
  }

  _onSummary(message) {
    this._data = message;
    this._error = undefined;
    this._updated = new Date();
    for (const domain of new Set([...this._expanded].map(detailDomain))) {
      this._loadDetail(domain);
    }
    if (this._view === "overview") this._loadFindings();
    this._render();
  }

  async _loadFindings() {
    if (this._findingsPending) return;
    this._findingsPending = true;
    try {
      this._findings = await this._hass.connection.sendMessagePromise({
        type: "integration_insights/findings",
        minutes: FINDINGS_MINUTES,
        language: this._hass.locale?.language || this._hass.language,
      });
      this._error = undefined;
    } catch (err) {
      this._error = err && err.message ? err.message : String(err);
    } finally {
      this._findingsPending = false;
    }
    this._render();
  }

  async _loadMemory(take) {
    if (this._snapshotting) return;
    this._snapshotting = take;
    this._render();
    try {
      this._memory = await this._hass.connection.sendMessagePromise({
        type: take ? "integration_insights/memory_snapshot" : "integration_insights/memory",
      });
      this._error = undefined;
    } catch (err) {
      this._error = err && err.message ? err.message : String(err);
    } finally {
      this._snapshotting = false;
    }
    this._render();
  }

  async _loadDetail(domain) {
    const minutes = this._minutes;
    try {
      const detail = await this._hass.connection.sendMessagePromise({
        type: "integration_insights/detail",
        domain,
        minutes,
      });
      if (minutes !== this._minutes) return;
      if ([...this._expanded].some((key) => detailDomain(key) === domain)) {
        this._details.set(domain, detail);
      }
    } catch (err) {
      this._error = err && err.message ? err.message : String(err);
    }
    this._render();
  }

  _onClick(ev) {
    const target = ev.target.closest("[data-action]");
    if (!target) return;
    const { action, value } = target.dataset;
    if (action === "menu") {
      this.dispatchEvent(
        new Event("hass-toggle-menu", { bubbles: true, composed: true })
      );
    } else if (action === "window") {
      this._minutes = Number(value);
      this._unsubscribe();
      this._details.clear();
      this._render();
      this._subscribe();
    } else if (action === "toggle") {
      const domain = detailDomain(value);
      if (this._expanded.has(value)) {
        this._expanded.delete(value);
        if (![...this._expanded].some((key) => detailDomain(key) === domain)) {
          this._details.delete(domain);
        }
      } else {
        this._expanded.add(value);
        this._loadDetail(domain);
      }
      this._render();
    } else if (action === "view") {
      this._view = value;
      if (value !== "memory") {
        this._subscribe();
        if (value === "overview" && this._data) this._loadFindings();
      } else {
        this._unsubscribe();
        if (!this._memory) this._loadMemory(false);
      }
      this._render();
    } else if (action === "sort") {
      if (this._sort === value) this._sortAscending = !this._sortAscending;
      else {
        this._sort = value;
        this._sortAscending = false;
      }
      this._render();
    } else if (action === "sort-logs" || action === "sort-files" || action === "sort-registry") {
      const which = `_${action.slice("sort-".length)}`;
      if (this[`${which}Sort`] === value) this[`${which}Ascending`] = !this[`${which}Ascending`];
      else {
        this[`${which}Sort`] = value;
        this[`${which}Ascending`] = false;
      }
      this._render();
    } else if (action === "sort-states") {
      if (this._statesSort === value) this._statesAscending = !this._statesAscending;
      else {
        this._statesSort = value;
        this._statesAscending = false;
      }
      this._render();
    } else if (action === "snapshot") {
      this._loadMemory(true);
    } else if (action === "memtoggle") {
      if (this._memExpanded.has(value)) this._memExpanded.delete(value);
      else this._memExpanded.add(value);
      this._render();
    } else if (action === "download") {
      this._download();
    } else if (action === "copy") {
      this._copy(value, target);
    } else if (action === "copyfinding") {
      this._copyFinding(Number(value), target);
    } else if (action === "show") {
      // The numbers behind a finding are those of its window
      this._view = target.dataset.view || "cpu";
      if (this._view === "memory") {
        this._unsubscribe();
        this._memExpanded.add(value);
        if (!this._memory) this._loadMemory(false);
      } else {
        const minutes = this._findings?.minutes || FINDINGS_MINUTES;
        if (this._minutes !== minutes) {
          this._minutes = minutes;
          this._unsubscribe();
          this._details.clear();
        }
        this._subscribe();
        this._expanded.add(value);
        this._loadDetail(detailDomain(value));
      }
      this._render();
      const row = this.shadowRoot.querySelector(`.row[data-value="${CSS.escape(value)}"]`);
      row?.focus();
      row?.scrollIntoView({ block: "nearest" });
    } else if (action === "navigate") {
      ev.preventDefault();
      history.pushState(null, "", value);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }
  }

  _onKeyDown(ev) {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    const row = ev.target.closest('.row[data-action="toggle"], .row[data-action="memtoggle"]');
    if (!row) return;
    ev.preventDefault();
    row.click();
  }

  _onToggle(ev) {
    const key = ev.target.dataset && ev.target.dataset.stack;
    if (!key) return;
    if (ev.target.open) this._openStacks.add(key);
    else this._openStacks.delete(key);
  }

  async _download() {
    if (!this._data) return;
    let full;
    try {
      full = await this._hass.connection.sendMessagePromise({
        type: "integration_insights/report",
        minutes: this._minutes,
      });
    } catch (err) {
      this._error = err && err.message ? err.message : String(err);
      this._render();
      return;
    }
    // Same content as the diagnostics download: no entry titles or names.
    const blob = new Blob([JSON.stringify(full.report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `integration-insights-${new Date().toISOString().slice(0, 19).replace(/:/g, "")}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async _copy(domain, button) {
    const detail = this._details.get(domain);
    if (!detail || !detail.item) return;
    await this._toClipboard(this._describe(detail), button, t("copy_as_text"));
  }

  // What a developer needs to look into a finding, ready for an issue. The
  // frame stays in English; title and text are those shown in the panel.
  async _copyFinding(index, button) {
    const finding = this._findings?.findings[index];
    if (!finding) return;
    const config = this._hass.config || {};
    const lines = [`Integration Insights: ${finding.title}`, ""];
    if (finding.domain) {
      lines.push(
        `Integration: ${finding.name} (${finding.domain})${finding.version ? `, version ${finding.version}` : ""}`
      );
    }
    lines.push(`Home Assistant ${config.version || "?"}`, "");
    lines.push(plainText(finding.description.split("\n\n")[0]));
    if (finding.evidence.length) {
      lines.push("", "Details:", ...finding.evidence.map((line) => `- ${line}`));
    }
    await this._toClipboard(lines.join("\n"), button, t("copy_report"));
  }

  async _toClipboard(text, button, label) {
    let done = false;
    try {
      await navigator.clipboard.writeText(text);
      done = true;
    } catch (_err) {
      // No clipboard API over plain http: fall back to a selection.
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      done = document.execCommand("copy");
      area.remove();
    }
    button.textContent = done ? t("copied") : t("copy_failed");
    setTimeout(() => {
      button.textContent = label;
    }, 1500);
  }

  // A plain text summary for a bug report or an LLM. It stays in English,
  // like the issue it goes into.
  _describe(detail) {
    const item = detail.item;
    const report = this._data.report;
    const lines = [
      `Integration Insights: ${item.domain}`,
      `Event loop CPU: ${item.loop_cpu_ms_per_min} ms per minute ` +
        `(${corePercent(item.loop_cpu_ms_per_min, "en")} of one core), ` +
        `${item.samples} samples over ${report.window_minutes} min` +
        (item.low_confidence ? " (few samples)" : ""),
    ];
    if (item.state_writes) {
      const sw = item.state_writes;
      lines.push(
        `State writes: ${sw.per_min} per min, ${sw.changes_per_min} changes, ${sw.attributes_only_per_min} attributes only, ${sw.repeated_per_min} repeated`
      );
      for (const [entityId, value] of Object.entries(sw.entities || {})) {
        lines.push(`- ${entityId}: ${value} per min`);
      }
      if (sw.attribute_kib_per_min) {
        lines.push(`Changed attributes: ${sw.attribute_kib_per_min} KiB per min`);
        for (const [entityId, value] of Object.entries(sw.attribute_entities || {})) {
          lines.push(`- ${entityId}: ${value} KiB per min`);
        }
      }
    }
    if (item.logs) {
      const lg = item.logs;
      lines.push(
        `Log records: ${logSummary(lg, "en", "en")}`
      );
      for (const [name, value] of Object.entries(lg.loggers)) {
        lines.push(`- ${name}: ${value} per min`);
      }
    }
    if (item.storage) {
      const st = item.storage;
      lines.push(`Storage writes: ${st.writes_per_min} per min, ${st.kib_per_min} KiB per min`);
      for (const [key, value] of Object.entries(st.files)) {
        lines.push(`- ${key}: ${value} per min`);
      }
    }
    if (item.registry) {
      lines.push(`Registry updates: ${registrySummary(item.registry, "en", "en")}`);
      for (const [name, value] of Object.entries(item.registry.fields)) {
        lines.push(`- ${name}: ${value} per min`);
      }
    }
    if (item.stall) {
      lines.push(
        `Event loop stood still: ${item.stall.ms} ms at ${isoTime(item.stall.at)}, running ${item.stall.function}`
      );
    }
    if (item.callbacks) {
      const cb = item.callbacks;
      lines.push(
        `Event loop callbacks: ${cb.wall_ms_per_min} ms/min wall time, ${cb.per_min} per min, ` +
          `longest ${cb.longest_ms} ms at ${isoTime(cb.longest_at)} in ${cb.longest_function}`
      );
      for (const row of cb.by_function) {
        lines.push(`- ${row.function}: ${row.wall_ms_per_min} ms/min, ${row.per_min} per min`);
      }
    }
    if (item.executor) {
      const ex = item.executor;
      lines.push(
        `Executor jobs: ${ex.cpu_ms_per_min} ms/min CPU, ${ex.wall_ms_per_min} ms/min wall, ${ex.jobs_per_min} jobs/min`
      );
      for (const job of ex.jobs) {
        lines.push(`- ${job.function}: ${job.cpu_ms_per_min} ms/min CPU, ${job.per_min} per min`);
      }
    }
    if (item.threads) {
      lines.push(`Threads: ${item.threads.cpu_ms_per_min} ms/min CPU`);
      for (const [name, value] of Object.entries(item.threads.by_name)) {
        lines.push(`- ${name}: ${value} ms/min`);
      }
    }
    if (item.via_library_ms_per_min) {
      lines.push(
        `Charged through libraries only this integration uses: ${item.via_library_ms_per_min} ms/min`
      );
    }
    if (item.via_context_ms_per_min) {
      lines.push(
        `Charged through the config entry context (core and shared library code run for this integration): ${item.via_context_ms_per_min} ms/min`
      );
    }
    lines.push("", "Hot spots (ms/min, hottest lines):");
    for (const spot of item.hot_spots) {
      const spotLines = Object.entries(spot.lines)
        .map(([line, value]) => `line ${line}: ${value}`)
        .join(", ");
      lines.push(`- ${spot.function}: ${spot.loop_cpu_ms_per_min} (${spotLines})`);
    }
    const pairs = (title, values) => {
      const entries = Object.entries(values);
      if (!entries.length) return;
      lines.push("", `${title}:`);
      for (const [key, value] of entries) lines.push(`- ${key}: ${value} ms/min`);
    };
    const names = (values, lookup) =>
      Object.fromEntries(
        Object.entries(values).map(([key, value]) => [lookup[key] ? `${lookup[key]} (${key})` : key, value])
      );
    pairs("Devices", names(item.devices, detail.device_names));
    pairs("Entities", names(item.entities, detail.entity_names));
    pairs("Libraries", item.libraries);
    pairs("Triggered by", item.triggered_by);
    item.stacks.forEach((stack, index) => {
      lines.push("", `Stack ${index + 1} (${stack.loop_cpu_ms_per_min} ms/min, innermost first):`);
      for (const frame of stack.frames) lines.push(`  ${frame}`);
    });
    return lines.join("\n");
  }

  _render() {
    const root = this.shadowRoot;
    const active = root.activeElement;
    // Finding cards repeat actions and links, so focus is kept by card
    const card = active?.closest?.("[data-finding]");
    const cardKey = card?.dataset.finding;
    const cardIndex = card ? [...card.querySelectorAll(FOCUSABLE)].indexOf(active) : -1;
    const focused = card ? null : active?.closest?.("[data-action], summary, a");
    const links = [...root.querySelectorAll("a")];
    let selector;
    if (focused?.dataset.action) {
      const { action, value } = focused.dataset;
      selector = `[data-action="${CSS.escape(action)}"]${value === undefined ? "" : `[data-value="${CSS.escape(value)}"]`}`;
    } else if (focused?.parentElement?.dataset.stack) {
      selector = `details[data-stack="${CSS.escape(focused.parentElement.dataset.stack)}"] > summary`;
    }
    const link = focused?.tagName === "A" ? links.indexOf(focused) : -1;
    root.innerHTML = `<style>${STYLE}</style>${this._renderHeader()}<main>${this._renderBody()}</main>`;
    if (cardIndex >= 0) {
      root
        .querySelector(`[data-finding="${CSS.escape(cardKey)}"]`)
        ?.querySelectorAll(FOCUSABLE)
        [cardIndex]?.focus();
    } else if (selector) root.querySelector(selector)?.focus();
    else if (link >= 0) root.querySelectorAll("a")[link]?.focus();
  }

  _renderHeader() {
    const menu = this._narrow
      ? `<button class="icon-button" data-action="menu" aria-label="${t("menu")}"><svg viewBox="0 0 24 24"><path d="${MENU_ICON}"></path></svg></button>`
      : "";
    const windows = WINDOWS.map(
      (minutes) =>
        `<button data-action="window" data-value="${minutes}" aria-pressed="${minutes === this._minutes}">${t("minutes", { minutes })}</button>`
    ).join("");
    const views = [
      "overview",
      "cpu",
      "states",
      "logs",
      "memory",
    ]
      .map(
        (view) =>
          `<button data-action="view" data-value="${view}" aria-pressed="${view === this._view}">${t(`view_${view}`)}</button>`
      )
      .join("");
    const tools =
      this._view === "states" || this._view === "logs"
        ? `<div class="segmented" role="group" aria-label="${t("time_window")}">${windows}</div>`
        : this._view === "overview"
        ? ""
        : this._view === "cpu"
        ? `<div class="segmented" role="group" aria-label="${t("time_window")}">${windows}</div>
      <button class="header-button" data-action="download" ${this._data ? "" : "disabled"}>${t("download_report")}</button>`
        : `<button class="header-button" data-action="snapshot" ${this._snapshotting ? "disabled" : ""}>${this._snapshotting ? t("taking_snapshot") : t("take_snapshot")}</button>`;
    return `<header>${menu}<h1>Integration Insights</h1>
      <div class="segmented" role="group" aria-label="${t("view")}">${views}</div>
      ${tools}
    </header>`;
  }

  _renderBody() {
    if (this._view === "memory") return this._renderMemory();
    if (this._view === "overview") return this._renderOverview();
    if (this._view === "states") return this._renderStates();
    if (this._view === "logs") return this._renderLogs();
    if (!this._data) {
      return this._error
        ? `<div class="message error">${escapeHtml(this._error)}</div>`
        : `<div class="message">${t("loading")}</div>`;
    }
    const { report } = this._data;
    const sampler = report.sampler;
    const samplesPerMinute = report.samples / Math.max(report.window_minutes, 1 / 60);
    const samplerCost = (sampler.handler_cpu_us_avg * samplesPerMinute) / 1000;
    // Timing every callback is measured exactly; part of it also shows as core in the samples.
    const timingCost = sampler.timing_cpu_ms_per_min || 0;
    const problems = sampler.samples_lost + sampler.handler_errors + (sampler.timing_errors || 0);
    const integrations = report.integrations;
    // The sampler's own time is never sampled, so it is added to what this integration does.
    const ownWork = integrations.find((item) => item.domain === "integration_insights")?.cpu_ms_per_min || 0;
    const top = integrations.length ? integrations[0].cpu_ms_per_min : 0;
    const background = report.executor_cpu_ms_per_min + report.thread_cpu_ms_per_min;

    const tiles = `<div class="summary">
      <div class="tile"><div class="label">${t("event_loop_cpu")}</div>
        <div class="value">${t("ms_per_min", { value: ms(report.loop_cpu_ms_per_min) })}</div>
        <div class="sub">${t("of_one_core", { value: corePercent(report.loop_cpu_ms_per_min) })}</div></div>
      <div class="tile"><div class="label">${t("event_loop_busy")}</div>
        <div class="value">${t("ms_per_min", { value: ms(report.loop_busy_ms_per_min) })}</div>
        <div class="sub">${t("event_loop_busy_sub")}</div></div>
      <div class="tile"><div class="label">${t("background_cpu")}</div>
        <div class="value">${t("ms_per_min", { value: ms(background) })}</div>
        <div class="sub">${t("background_cpu_sub", { executor: ms(report.executor_cpu_ms_per_min), threads: ms(report.thread_cpu_ms_per_min) })}</div></div>
      <div class="tile"><div class="label">${t("window")}</div>
        <div class="value">${t("minutes", { minutes: report.window_minutes })}</div>
        <div class="sub">${t("samples", { count: report.samples.toLocaleString(LOCALE) })}</div></div>
      <div class="tile"><div class="label">${t("measuring_costs")}</div>
        <div class="value">${t("ms_per_min", { value: ms(samplerCost + timingCost + ownWork) })}</div>
        <div class="sub">${t("measuring_costs_sub", { sampling: ms(samplerCost), timing: ms(timingCost), own: ms(ownWork) })}</div></div>
      <div class="tile${problems ? " warn" : ""}"><div class="label">${t("sampler")}</div>
        <div class="value">${problems ? t("sampler_problems", { count: problems.toLocaleString(LOCALE) }) : t("sampler_ok")}</div>
        <div class="sub">${t("sampler_sub", {
          lost: sampler.samples_lost.toLocaleString(LOCALE),
          errors: (sampler.handler_errors + (sampler.timing_errors || 0)).toLocaleString(LOCALE),
          slowdowns: sampler.backoffs.toLocaleString(LOCALE),
        })}</div></div>
    </div>`;

    if (!integrations.length) {
      return `${tiles}<div class="card"><div class="message">${t("no_samples")}</div></div>`;
    }

    const key = this._sort;
    const direction = this._sortAscending ? 1 : -1;
    const sorted = [...integrations].sort(
      (a, b) => direction * ((a[key] || 0) - (b[key] || 0)) || a.domain.localeCompare(b.domain)
    );
    const rows = sorted
      .map((item) => {
        const expanded = this._expanded.has(item.domain);
        const name = this._displayName(item.domain);
        const width = top ? Math.max((item.cpu_ms_per_min / top) * 100, 1) : 0;
        const badge = item.low_confidence
          ? `<span class="badge" title="${t("few_samples_title")}">${t("few_samples")}</span>`
          : "";
        const rough = item.low_confidence ? `<span class="rough" title="${t("few_samples_title")}">~</span>` : "";
        return `<div class="row cpu" data-action="toggle" data-value="${escapeHtml(item.domain)}" role="button" tabindex="0" aria-expanded="${expanded}">
            <div class="name">
              <div class="title"><svg class="chev" viewBox="0 0 24 24"><path fill="currentColor" d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg>
                <span>${escapeHtml(name)}</span>${badge}</div>
              <div class="domain">${escapeHtml(item.domain)}</div>
              <div class="bar" style="width:${width.toFixed(1)}%"></div>
            </div>
            <div class="num">${rough}${ms(item.loop_cpu_ms_per_min)}</div>
            <div class="num col-bg">${ms(item.background_cpu_ms_per_min)}</div>
            <div class="num">${corePercent(item.cpu_ms_per_min)}</div>
            <div class="num col-samples">${item.samples}</div>
          </div>${expanded ? this._renderDetail(item) : ""}`;
      })
      .join("");

    const updated = this._updated ? this._updated.toLocaleTimeString(LOCALE) : "";
    return `${tiles}<div class="card">
        <div class="card-head cpu"><div>${t("col_integration")}</div>${this._sortHeader("loop_cpu_ms_per_min", t("col_loop"))}${this._sortHeader("background_cpu_ms_per_min", t("col_background"), "col-bg")}${this._sortHeader("cpu_ms_per_min", t("col_core"))}${this._sortHeader("samples", t("col_samples"), "col-samples")}</div>
        ${rows}
      </div>
      <div class="footer">${t("cpu_footer", { interval: sampler.interval_ms, time: updated })}${this._error ? ` · <span class="error">${escapeHtml(this._error)}</span>` : ""}</div>`;
  }

  _renderStates() {
    if (!this._data) {
      return this._error
        ? `<div class="message error">${escapeHtml(this._error)}</div>`
        : `<div class="message">${t("loading")}</div>`;
    }
    const { report } = this._data;
    const key = this._statesSort;
    const direction = this._statesAscending ? 1 : -1;
    const integrations = report.integrations
      .filter((item) => item.state_writes_per_min)
      .sort((a, b) => direction * ((a[key] || 0) - (b[key] || 0)) || a.domain.localeCompare(b.domain));
    const sum = (key) => integrations.reduce((total, item) => total + (item[key] || 0), 0);
    const changes = sum("state_changes_per_min");
    const attributesOnly = sum("state_attributes_only_per_min");
    const repeated = sum("state_repeated_per_min");
    const attributeKib = sum("attribute_kib_per_min");
    const busiest = [...integrations].sort((a, b) => b.state_writes_per_min - a.state_writes_per_min)[0];
    const tiles = `<div class="summary">
      <div class="tile"><div class="label">${t("changes")}</div>
        <div class="value">${t("per_min", { value: ms(changes) })}</div>
        <div class="sub">${t("changes_sub")}</div></div>
      <div class="tile"><div class="label">${t("attributes_only")}</div>
        <div class="value">${t("per_min", { value: ms(attributesOnly) })}</div>
        <div class="sub">${t("attributes_only_sub")}</div></div>
      <div class="tile"><div class="label">${t("repeated")}</div>
        <div class="value">${t("per_min", { value: ms(repeated) })}</div>
        <div class="sub">${t("repeated_sub")}</div></div>
      <div class="tile"><div class="label">${t("changed_attributes")}</div>
        <div class="value">${t("kib_per_min", { value: ms(attributeKib) })}</div>
        <div class="sub">${t("changed_attributes_sub")}</div></div>
      <div class="tile"><div class="label">${t("busiest")}</div>
        <div class="value">${busiest ? escapeHtml(this._displayName(busiest.domain)) : t("none")}</div>
        <div class="sub">${busiest ? t("writes_per_min", { value: ms(busiest.state_writes_per_min) }) : t("no_state_writes_yet")}</div></div>
      <div class="tile"><div class="label">${t("window")}</div>
        <div class="value">${t("minutes", { minutes: report.window_minutes })}</div>
        <div class="sub">${t("counted_at_bus")}</div></div>
    </div>`;
    if (!integrations.length) {
      return `${tiles}<div class="card"><div class="message">${t("no_state_writes_window_yet")}</div></div>`;
    }
    const top = Math.max(...integrations.map((item) => item[key] || 0)) || 1;
    const rows = integrations
      .map((item) => {
        const expanded = this._expanded.has(item.domain);
        const name = this._displayName(item.domain);
        const width = Math.max(((item[key] || 0) / top) * 100, 1);
        return `<div class="row states" data-action="toggle" data-value="${escapeHtml(item.domain)}" role="button" tabindex="0" aria-expanded="${expanded}">
            <div class="name">
              <div class="title"><svg class="chev" viewBox="0 0 24 24"><path fill="currentColor" d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg>
                <span>${escapeHtml(name)}</span></div>
              <div class="domain">${escapeHtml(item.domain)}</div>
              <div class="bar" style="width:${width.toFixed(1)}%"></div>
            </div>
            <div class="num">${ms(item.state_changes_per_min || 0)}</div>
            <div class="num">${ms(item.state_attributes_only_per_min || 0)}</div>
            <div class="num">${ms(item.state_repeated_per_min || 0)}</div>
          </div>${expanded ? this._renderStateDetail(item) : ""}`;
      })
      .join("");
    const updated = this._updated ? this._updated.toLocaleTimeString(LOCALE) : "";
    return `${tiles}<div class="card">
        <div class="card-head states"><div>${t("col_integration")}</div>${this._statesHeader("state_changes_per_min", t("col_changes"))}${this._statesHeader("state_attributes_only_per_min", t("col_attributes"))}${this._statesHeader("state_repeated_per_min", t("col_repeated"))}</div>
        ${rows}
      </div>
      <div class="footer">${t("states_footer", { time: updated })}</div>`;
  }

  _renderStateDetail(brief) {
    const detail = this._details.get(brief.domain);
    if (!detail) return `<div class="detail"><p class="note">${t("loading")}</p></div>`;
    const item = detail.item;
    const sw = item && item.state_writes;
    if (!sw) return `<div class="detail"><p class="note">${t("no_state_writes_window")}</p></div>`;
    const names = detail.entity_names || {};
    const chips = Object.entries(sw.entities || {})
      .map(
        ([entityId, value]) =>
          `<span class="chip" title="${escapeHtml(entityId)}">${escapeHtml(names[entityId] || entityId)} · ${amount(value)}/min</span>`
      )
      .join("");
    const sizes = Object.entries(sw.attribute_entities || {})
      .map(
        ([entityId, value]) =>
          `<span class="chip" title="${escapeHtml(entityId)}">${escapeHtml(names[entityId] || entityId)} · ${amount(value)} KiB/min</span>`
      )
      .join("");
    const attributes = sw.attribute_kib_per_min
      ? `<h3>${t("changed_attributes_heading", { value: plain(sw.attribute_kib_per_min) })}</h3><div class="pairs">${sizes}</div>`
      : "";
    return `<div class="detail"><p class="note">${this._writesSummary(sw)}</p><h3>${t("most_changes")}</h3><div class="pairs">${chips}</div>${attributes}</div>`;
  }

  _writesSummary(sw) {
    return t("writes_summary", {
      writes: amount(sw.per_min),
      changes: amount(sw.changes_per_min),
      attributes: amount(sw.attributes_only_per_min),
      repeated: amount(sw.repeated_per_min),
    });
  }

  _renderLogs() {
    if (!this._data) {
      return this._error
        ? `<div class="message error">${escapeHtml(this._error)}</div>`
        : `<div class="message">${t("loading")}</div>`;
    }
    const { report } = this._data;
    const all = report.integrations;
    const sum = (items, key) => items.reduce((total, item) => total + (item[key] || 0), 0);
    const logged = all.filter(
      (item) => item.log_warnings_per_min || item.log_errors_per_min || item.log_debug_per_min
    );
    const storesCounted = report.sampler?.stores_counted !== false;
    const saving = all.filter((item) => item.store_writes_per_min);
    const registering = all.filter((item) => item.registry_updates_per_min);
    const sorted = (items, key, ascending) =>
      [...items].sort(
        (a, b) => (ascending ? 1 : -1) * ((a[key] || 0) - (b[key] || 0)) || a.domain.localeCompare(b.domain)
      );
    const tiles = `<div class="summary">
      <div class="tile"><div class="label">${t("warnings")}</div>
        <div class="value">${t("per_min", { value: amount(sum(all, "log_warnings_per_min")) })}</div>
        <div class="sub">${t("warnings_sub")}</div></div>
      <div class="tile"><div class="label">${t("errors")}</div>
        <div class="value">${t("per_min", { value: amount(sum(all, "log_errors_per_min")) })}</div>
        <div class="sub">${t("errors_sub")}</div></div>
      <div class="tile"><div class="label">${t("debug")}</div>
        <div class="value">${t("per_min", { value: amount(sum(all, "log_debug_per_min")) })}</div>
        <div class="sub">${t("debug_sub", { value: amount(sum(all, "log_info_per_min")) })}</div></div>
      <div class="tile"><div class="label">${t("saved_files")}</div>
        <div class="value">${storesCounted ? t("per_min", { value: amount(sum(saving, "store_writes_per_min")) }) : t("not_counted")}</div>
        <div class="sub">${storesCounted ? t("saved_files_sub", { value: amount(sum(saving, "store_kib_per_min")) }) : t("not_this_version")}</div></div>
      <div class="tile"><div class="label">${t("registry_updates")}</div>
        <div class="value">${t("per_min", { value: amount(sum(registering, "registry_updates_per_min")) })}</div>
        <div class="sub">${t("registry_updates_sub")}</div></div>
      <div class="tile"><div class="label">${t("window")}</div>
        <div class="value">${t("minutes", { minutes: report.window_minutes })}</div>
        <div class="sub">${t("counted_where")}</div></div>
    </div>`;
    const row = (table, item, cells) => {
      const key = `${table}:${item.domain}`;
      const expanded = this._expanded.has(key);
      const name = this._displayName(item.domain);
      return `<div class="row ${table === "logs" ? "states" : "files"}" data-action="toggle" data-value="${escapeHtml(key)}" role="button" tabindex="0" aria-expanded="${expanded}">
          <div class="name">
            <div class="title"><svg class="chev" viewBox="0 0 24 24"><path fill="currentColor" d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg>
              <span>${escapeHtml(name)}</span></div>
            <div class="domain">${escapeHtml(item.domain)}</div>
          </div>
          ${cells.map((value) => `<div class="num">${value}</div>`).join("")}
        </div>${expanded ? this._renderOutputDetail(table, item) : ""}`;
    };
    const header = (action, sortKey, ascending, columns) =>
      columns
        .map(([key, label]) => {
          const active = sortKey === key;
          const arrow = active ? (ascending ? " ▲" : " ▼") : "";
          return `<button class="num sort${active ? " active" : ""}" data-action="${action}" data-value="${key}" aria-sort="${active ? (ascending ? "ascending" : "descending") : "none"}">${sortLabel(label)}${arrow}</button>`;
        })
        .join("");
    const logRows = sorted(logged, this._logsSort, this._logsAscending)
      .map((item) =>
        row("logs", item, [
          rate(item.log_warnings_per_min),
          rate(item.log_errors_per_min),
          rate(item.log_debug_per_min),
        ])
      )
      .join("");
    const fileRows = sorted(saving, this._filesSort, this._filesAscending)
      .map((item) => row("files", item, [rate(item.store_writes_per_min), amount(item.store_kib_per_min || 0)]))
      .join("");
    const registryRows = sorted(registering, this._registrySort, this._registryAscending)
      .map((item) => row("registry", item, [rate(item.registry_updates_per_min), rate(item.registry_saves_per_min)]))
      .join("");
    const logs = logged.length
      ? `<div class="card">
        <div class="card-head states"><div>${t("col_log")}</div>${header("sort-logs", this._logsSort, this._logsAscending, [
          ["log_warnings_per_min", t("col_warnings")],
          ["log_errors_per_min", t("col_errors")],
          ["log_debug_per_min", t("col_debug")],
        ])}</div>${logRows}</div>`
      : `<div class="card"><div class="message">${t("no_log_lines")}</div></div>`;
    const files = saving.length
      ? `<div class="card">
        <div class="card-head files"><div>${t("saved_files")}</div>${header("sort-files", this._filesSort, this._filesAscending, [
          ["store_writes_per_min", t("col_saves")],
          ["store_kib_per_min", t("col_kib")],
        ])}</div>${fileRows}</div>`
      : `<div class="card"><div class="message">${
          storesCounted ? t("no_files_saved") : t("files_not_counted")
        }</div></div>`;
    const registry = registering.length
      ? `<div class="card">
        <div class="card-head files"><div>${t("registry_updates")}</div>${header("sort-registry", this._registrySort, this._registryAscending, [
          ["registry_updates_per_min", t("col_updates")],
          ["registry_saves_per_min", t("col_saves")],
        ])}</div>${registryRows}</div>`
      : `<div class="card"><div class="message">${t("no_registry_updates")}</div></div>`;
    const updated = this._updated ? this._updated.toLocaleTimeString(LOCALE) : "";
    return `${tiles}${logs}${files}${registry}
      <div class="footer">${t("logs_footer", { time: updated })}</div>`;
  }

  _renderOutputDetail(table, brief) {
    const detail = this._details.get(brief.domain);
    if (!detail) return `<div class="detail"><p class="note">${t("loading")}</p></div>`;
    const item = detail.item || {};
    const chips = (entries, unit) =>
      Object.entries(entries || {})
        .map(([name, value]) => `<span class="chip">${escapeHtml(name)} · ${amount(value)}${unit}</span>`)
        .join("");
    const parts = [];
    if (table === "logs" && item.logs) {
      const lg = item.logs;
      parts.push(`<p class="note">${logSummary(lg)}.</p>`);
      parts.push(`<h3>${t("loggers_most")}</h3><div class="pairs">${chips(item.logs.loggers, "/min") || t("none")}</div>`);
    }
    if (table === "files" && item.storage) {
      parts.push(`<h3>${t("files_saved_most")}</h3><div class="pairs">${chips(item.storage.files, "/min")}</div>`);
    }
    if (table === "registry" && item.registry) {
      parts.push(`<p class="note">${registrySummary(item.registry)}</p>`);
      parts.push(`<h3>${t("registry_changed_most")}</h3><div class="pairs">${chips(item.registry.fields, "/min")}</div>`);
    }
    return `<div class="detail">${parts.join("") || `<p class="note">${t("nothing_window")}</p>`}</div>`;
  }

  _statesHeader(key, label) {
    const active = this._statesSort === key;
    const arrow = active ? (this._statesAscending ? " ▲" : " ▼") : "";
    return `<button class="num sort${active ? " active" : ""}" data-action="sort-states" data-value="${key}" aria-sort="${active ? (this._statesAscending ? "ascending" : "descending") : "none"}">${sortLabel(label)}${arrow}</button>`;
  }

  _sortHeader(key, label, extra = "") {
    const active = this._sort === key;
    const arrow = active ? (this._sortAscending ? " ▲" : " ▼") : "";
    return `<button class="num sort${active ? " active" : ""} ${extra}" data-action="sort" data-value="${key}" aria-sort="${active ? (this._sortAscending ? "ascending" : "descending") : "none"}">${sortLabel(label)}${arrow}</button>`;
  }

  _displayName(domain) {
    return domain === "core"
      ? t("core_name")
      : this._data.names[domain] || domain;
  }

  _ownerName(owner) {
    if (owner.startsWith("lib:")) return t("owner_library", { name: owner.slice(4) });
    if (owner.startsWith("core:")) return t("owner_core", { name: owner.slice(5) });
    if (owner === "core") return t("owner_core_code");
    if (owner === "python") return t("owner_python");
    if (owner === "shared") return t("owner_shared");
    return this._memory.names[owner] || owner;
  }

  _renderOverview() {
    if (!this._findings) {
      return this._error
        ? `<div class="message error">${escapeHtml(this._error)}</div>`
        : `<div class="message">${t("loading")}</div>`;
    }
    const { verdict, findings } = this._findings;
    const problems = findings.filter((f) => f.severity === "problem").length;
    const notices = findings.filter((f) => f.severity === "notice").length;
    const measuring = findings.some((f) => f.key === "measuring");
    const head = measuring
      ? t("still_measuring")
      : verdict === "ok"
        ? t("nothing_unusual", { minutes: this._findings.minutes || FINDINGS_MINUTES })
        : verdict === "problem"
        ? t(problems === 1 ? "problems_found_one" : "problems_found", { count: problems }) +
          (notices ? t("more_worth_a_look", { count: notices }) : "")
        : t(notices === 1 ? "worth_a_look_one" : "worth_a_look", { count: notices });
    const parts = [t("checked_loop"), t("checked_background"), t("checked_states"), t("checked_logs")];
    if (this._data?.report?.sampler?.stores_counted !== false) parts.push(t("checked_files"));
    parts.push(t("checked_registry"));
    if (this._memory?.memory?.latest?.previous_taken) parts.push(t("checked_memory"));
    const checked = joinList(parts);
    const state = measuring ? "info" : verdict;
    const mark = measuring ? "…" : verdict === "ok" ? "✓" : verdict === "problem" ? "✕" : "!";
    const banner = `<div class="verdict ${state}" role="status">
        <div class="mark" aria-hidden="true">${mark}</div>
        <div><div class="head">${escapeHtml(head)}</div>
        ${measuring ? "" : `<div class="sub">${t("checked", { list: checked })}</div>`}</div>
      </div>`;
    const cards = findings
      .map((finding, index) => {
        const stack = `finding:${finding.key}:${finding.domain || ""}`;
        const evidence = finding.evidence.length
          ? `<details data-stack="${escapeHtml(stack)}" ${this._openStacks.has(stack) ? "open" : ""}><summary>${t("details_for_developers")}</summary><ul>${finding.evidence
              .map((line) => `<li>${escapeHtml(line)}</li>`)
              .join("")}</ul></details>`
          : "";
        const actions = finding.domain
          ? `<div class="actions">
              <button data-action="copyfinding" data-value="${index}">${t("copy_report")}</button>
              <button data-action="show" data-view="${FINDING_VIEWS[finding.key]?.[0] || "cpu"}" data-value="${escapeHtml(`${FINDING_VIEWS[finding.key]?.[1] || ""}${finding.domain}`)}">${t("show_details")}</button>
            </div>`
          : "";
        return `<section class="finding ${escapeHtml(finding.severity)}" data-finding="${escapeHtml(`${finding.key}:${finding.domain || ""}`)}">
            <h2>${escapeHtml(finding.title)}</h2>
            <div class="text">${renderText(finding.description)}</div>
            ${actions}${evidence}
          </section>`;
      })
      .join("");
    const error = this._error ? `<div class="message error">${escapeHtml(this._error)}</div>` : "";
    return `${error}${banner}${cards}
      <div class="footer">${t("overview_footer")}</div>`;
  }

  _renderMemory() {
    const error = this._error ? `<div class="message error">${escapeHtml(this._error)}</div>` : "";
    if (!this._memory) return error || `<div class="message">${t("loading")}</div>`;
    const latest = this._memory.memory.latest;
    if (!latest) {
      return `${error}<div class="card"><div class="message">${t("no_snapshot")}</div>
        <div class="actions snapshot"><button class="action" data-action="snapshot" ${this._snapshotting ? "disabled" : ""}>${this._snapshotting ? t("taking_snapshot") : t("take_snapshot")}</button></div></div>`;
    }
    const delta = (value, unit = "") => {
      if (value === undefined || value === null || value === 0) return "";
      const cls = value > 0 ? "up" : "down";
      return `<span class="delta ${cls}">${value > 0 ? "+" : ""}${value.toLocaleString(LOCALE)}${unit}</span>`;
    };
    const balance = latest.balance;
    const mibTile = (label, value, sub) =>
      value === undefined
        ? ""
        : `<div class="tile"><div class="label">${label}</div>
        <div class="value">${t("mib", { value: value.toLocaleString(LOCALE) })}</div><div class="sub">${sub}</div></div>`;
    const share = (value) =>
      balance.rss_mib ? t("of_resident", { percent: Math.round((value / balance.rss_mib) * 100) }) : "&nbsp;";
    const taken = new Date(latest.taken).toLocaleString(LOCALE);
    const since = latest.previous_taken
      ? t("compared_with", { time: new Date(latest.previous_taken).toLocaleString(LOCALE) })
      : t("first_snapshot");
    const tiles = `<div class="summary">
      ${mibTile(t("resident_memory"), balance.rss_mib, delta((latest.process_change || {}).rss_mib, " MiB") || "&nbsp;")}
      ${mibTile(t("integrations"), balance.integration_mib, share(balance.integration_mib))}
      ${mibTile(t("libraries"), balance.library_mib, share(balance.library_mib))}
      ${mibTile(t("ha_core"), balance.core_mib, share(balance.core_mib))}
      ${mibTile(t("outside_python"), balance.not_in_python_mib, t("outside_python_sub"))}
      <div class="tile"><div class="label">${t("snapshot")}</div>
        <div class="value">${escapeHtml(taken)}</div>
        <div class="sub">${escapeHtml(t("snapshot_sub", { since, ms: latest.walk_ms.toLocaleString(LOCALE) }))}</div></div>
    </div>`;
    const rows = latest.owners
      .map((row) => {
        const expanded = this._memExpanded.has(row.owner);
        const c = row.change || {};
        const detail = expanded
          ? `<div class="detail"><p class="note">${t("memory_detail", {
              data: row.data_kib.toLocaleString(LOCALE),
              code: row.code_kib.toLocaleString(LOCALE),
              unreached: row.unreached_kib.toLocaleString(LOCALE),
              dispatcher: row.dispatcher.toLocaleString(LOCALE),
            })}${delta(c.dispatcher)}</p></div>`
          : "";
        return `<div class="row mem" data-action="memtoggle" data-value="${escapeHtml(row.owner)}" role="button" tabindex="0" aria-expanded="${expanded}">
            <div class="name"><div class="title"><svg class="chev" viewBox="0 0 24 24"><path fill="currentColor" d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg>
              <span>${escapeHtml(this._ownerName(row.owner))}</span></div><div class="domain">${escapeHtml(row.owner)}</div></div>
            <div class="num">${Math.round(row.kib).toLocaleString(LOCALE)}${delta(c.kib && Math.round(c.kib))}</div>
            <div class="num">${Math.round(row.data_kib).toLocaleString(LOCALE)}</div>
            <div class="num">${row.listeners.toLocaleString(LOCALE)}${delta(c.listeners)}</div>
            <div class="num col-wide">${row.timers.toLocaleString(LOCALE)}${delta(c.timers)}</div>
            <div class="num col-wide">${row.tasks.toLocaleString(LOCALE)}${delta(c.tasks)}</div>
          </div>${detail}`;
      })
      .join("");
    return `${error}${tiles}<div class="card">
        <div class="card-head mem"><div>${t("col_owner")}</div><div class="num">${t("col_kib")}</div><div class="num">${t("col_data_kib")}</div><div class="num">${t("col_listeners")}</div><div class="num col-wide">${t("col_timers")}</div><div class="num col-wide">${t("col_tasks")}</div></div>
        ${rows}
      </div>
      <div class="footer">${t("memory_footer")}</div>`;
  }

  _renderDetail(brief) {
    const detail = this._details.get(brief.domain);
    if (!detail) return `<div class="detail"><p class="note">${t("loading")}</p></div>`;
    const item = detail.item;
    if (!item) return `<div class="detail"><p class="note">${t("no_data")}</p></div>`;
    const parts = [];
    if (item.domain === "core") parts.push(`<p class="note">${t("core_note")}</p>`);
    if (item.via_library_ms_per_min) {
      parts.push(
        `<p class="note">${t("via_library", { value: ms(item.via_library_ms_per_min) })}</p>`
      );
    }
    if (item.via_context_ms_per_min) {
      parts.push(
        `<p class="note">${t("via_context", { value: ms(item.via_context_ms_per_min) })}</p>`
      );
    }
    if (item.state_writes) {
      const sw = item.state_writes;
      const chips = Object.entries(sw.entities || {})
        .map(([entityId, value]) => `<span class="chip">${escapeHtml(entityId)} · ${plain(value)}/min</span>`)
        .join("");
      const size = sw.attribute_kib_per_min
        ? t("changed_attributes_size", { value: plain(sw.attribute_kib_per_min) })
        : "";
      parts.push(
        `<h3>${t("state_writes")}</h3><p class="note">${this._writesSummary(sw)}${size}${t("most_changes_inline")}</p><div class="pairs">${chips}</div>`
      );
    }
    if (item.logs) {
      const lg = item.logs;
      const chips = Object.entries(lg.loggers)
        .map(([name, value]) => `<span class="chip">${escapeHtml(name)} · ${plain(value)}/min</span>`)
        .join("");
      parts.push(
        `<h3>${t("log")}</h3><p class="note">${logSummary(lg)}.</p><div class="pairs">${chips}</div>`
      );
    }
    if (item.storage) {
      const st = item.storage;
      const chips = Object.entries(st.files)
        .map(([key, value]) => `<span class="chip">${escapeHtml(key)} · ${plain(value)}/min</span>`)
        .join("");
      parts.push(
        `<h3>${t("saved_files")}</h3><p class="note">${t("saves_summary", { saves: amount(st.writes_per_min), kib: amount(st.kib_per_min) })}</p><div class="pairs">${chips}</div>`
      );
    }
    if (item.registry) {
      const chips = Object.entries(item.registry.fields)
        .map(([key, value]) => `<span class="chip">${escapeHtml(key)} · ${value}/min</span>`)
        .join("");
      parts.push(
        `<h3>${t("registry_updates")}</h3><p class="note">${registrySummary(item.registry)}</p><div class="pairs">${chips}</div>`
      );
    }
    if (item.stall) {
      parts.push(
        `<h3>${t("stall")}</h3><p class="note">${t("stall_text", {
          ms: ms(item.stall.ms),
          time: escapeHtml(localTime(item.stall.at)),
          function: `<span class="code">${escapeHtml(item.stall.function)}</span>`,
        })}</p>`
      );
    }
    if (item.callbacks) {
      const cb = item.callbacks;
      const rows = cb.by_function
        .map(
          (row) => `<div class="spot"><div class="code">${escapeHtml(row.function)}</div>
            <div class="num">${ms(row.wall_ms_per_min)} ms/min</div>
            <div class="lines"><span class="chip">${t("per_min", { value: amount(row.per_min) })}</span></div></div>`
        )
        .join("");
      parts.push(
        `<h3>${t("callbacks")}</h3><p class="note">${t("callbacks_text", {
          wall: ms(cb.wall_ms_per_min),
          count: amount(cb.per_min),
          longest: ms(cb.longest_ms),
          time: escapeHtml(localTime(cb.longest_at)),
          function: `<span class="code">${escapeHtml(cb.longest_function)}</span>`,
        })}</p>${rows}`
      );
    }
    if (item.executor) {
      const ex = item.executor;
      const jobs = ex.jobs
        .map(
          (job) => `<div class="spot"><div class="code">${escapeHtml(job.function)}</div>
            <div class="num">${ms(job.cpu_ms_per_min)} ms/min</div>
            <div class="lines"><span class="chip">${t("per_min", { value: amount(job.per_min) })}</span></div></div>`
        )
        .join("");
      parts.push(
        `<h3>${t("executor")}</h3><p class="note">${t("executor_text", {
          cpu: ms(ex.cpu_ms_per_min),
          wall: ms(ex.wall_ms_per_min),
          jobs: amount(ex.jobs_per_min),
        })}</p>${jobs}`
      );
    }
    if (item.threads) {
      const chips = Object.entries(item.threads.by_name)
        .map(([name, value]) => `<span class="chip">${escapeHtml(name)} · ${ms(value)}</span>`)
        .join("");
      parts.push(`<h3>${t("threads")}</h3><div class="pairs">${chips}</div>`);
    }
    if (item.hot_spots.length) {
      const spots = item.hot_spots
        .map((spot) => {
          const chips = Object.entries(spot.lines)
            .map(([line, value]) => `<span class="chip">${t("line", { line: escapeHtml(line), value: ms(value) })}</span>`)
            .join("");
          return `<div class="spot"><div class="code">${escapeHtml(spot.function)}</div>
            <div class="num">${ms(spot.loop_cpu_ms_per_min)} ms/min</div>
            <div class="lines">${chips}</div></div>`;
        })
        .join("");
      parts.push(`<h3>${t("hot_spots")}</h3>${spots}`);
    }
    const pairs = (title, values, label = (key) => key, mono = false) => {
      const entries = Object.entries(values);
      if (!entries.length) return;
      const chips = entries
        .map(
          ([key, value]) =>
            `<span class="chip"${mono ? "" : ' style="font-family:inherit"'}>${escapeHtml(label(key))} · ${ms(value)}</span>`
        )
        .join("");
      parts.push(`<h3>${title}</h3><div class="pairs">${chips}</div>`);
    };
    pairs(t("devices"), item.devices, (key) => detail.device_names[key] || key);
    pairs(
      t("entities"),
      item.entities,
      (key) => {
        const name = detail.entity_names[key];
        return name ? `${name} (${key})` : key;
      }
    );
    pairs(t("libraries"), item.libraries, undefined, true);
    pairs(t("triggered_by"), item.triggered_by, (key) => this._data.names[key] || key);
    pairs(t("config_entries"), item.config_entries, (key) => detail.entry_titles[key] || key);
    if (item.stacks.length) {
      const stacks = item.stacks
        .map((stack, index) => {
          const key = `${item.domain}:${index}`;
          const frames = stack.frames.map((frame) => `<li>${escapeHtml(frame)}</li>`).join("");
          return `<details data-stack="${escapeHtml(key)}" ${this._openStacks.has(key) ? "open" : ""}>
            <summary>${t("stack", { number: index + 1, value: ms(stack.loop_cpu_ms_per_min) })}</summary>
            <ol class="frames">${frames}</ol></details>`;
        })
        .join("");
      parts.push(`<h3>${t("stacks")}</h3>${stacks}`);
    }
    parts.push(
      `<div class="actions"><button class="action" data-action="copy" data-value="${escapeHtml(item.domain)}">${t("copy_as_text")}</button></div>`
    );
    return `<div class="detail">${parts.join("")}</div>`;
  }
}

// An open tab keeps the old module after an update until it reloads.
if (!customElements.get("integration-insights-panel")) {
  customElements.define("integration-insights-panel", IntegrationInsightsPanel);
}
