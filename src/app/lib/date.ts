export const toISODate = (d: Date) => d.toISOString().split("T")[0];

export const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const isSameISODate = (aISO: string, bISO: string) => aISO === bISO;

export const addDaysISO = (iso: string, days: number) => {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return toISODate(d);
};

export const daysBetweenISO = (fromISO: string, toISO: string) => {
  const from = new Date(fromISO + "T00:00:00").getTime();
  const to = new Date(toISO + "T00:00:00").getTime();
  return Math.floor((to - from) / (1000 * 60 * 60 * 24));
};
