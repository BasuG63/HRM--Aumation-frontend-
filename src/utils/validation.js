export function required(value, label) {
  if (value === undefined || value === null || String(value).trim() === "") {
    return `${label} is required`;
  }
  return "";
}

export function positiveNumber(value, label) {
  if (value === "" || value === undefined) return `${label} is required`;
  if (Number(value) < 0) return `${label} cannot be negative`;
  return "";
}

export function dateRange(start, end) {
  if (!start || !end) return "Start date and end date are required";
  if (start > end) return "Start date cannot be after end date";
  return "";
}