export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { timeZone: "UTC" });
