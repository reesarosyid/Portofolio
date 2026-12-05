// Newest first. Ties keep file order (sort is stable); unreadable dates go last.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const BOTTOM = -Infinity;

const year = (value) => (/^\d{4}$/.test(value) ? Number(value) : BOTTOM);

const month = (value) => {
  const [, name, y] = /^([A-Z][a-z]{2}) (\d{4})$/.exec(value || "") || [];
  return MONTHS.includes(name) ? y * 12 + MONTHS.indexOf(name) : BOTTOM;
};

const day = (value) => {
  const [, name, d, y] = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/.exec(value || "") || [];
  return MONTHS.includes(name) ? (y * 12 + MONTHS.indexOf(name)) * 100 + Number(d) : BOTTOM;
};

// "Present", or a start without an end, means still ongoing
const end = (value, start, parse) => (value === "Present" || (!value && parse(start) !== BOTTOM) ? Infinity : parse(value));

const newest = (items, keys) =>
  [...items].sort((a, b) => {
    const ka = keys(a);
    const kb = keys(b);
    const i = ka.findIndex((value, n) => value !== kb[n]);
    return i < 0 ? 0 : ka[i] > kb[i] ? -1 : 1;
  });

export const byEducation = (items) => newest(items, (x) => [end(x.end_date, x.start_date, year), year(x.start_date)]);
export const byExperience = (items) => newest(items, (x) => [end(x.period?.end, x.period?.start, month), month(x.period?.start)]);
export const byPublication = (items) => newest(items, (x) => [day(x.date)]);
export const byCertificate = (items) => newest(items, (x) => [month(x.issued)]);
export const byProject = (items) => newest(items, (x) => [year(x.year)]);
export const byAward = (items) => newest(items, (x) => [month(x.date)]);
