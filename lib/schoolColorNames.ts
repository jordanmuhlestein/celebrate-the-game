export interface SchoolColorNames {
  primary: string;
  secondary: string;
}

export function parseSchoolColorNames(
  schoolColors?: string | null,
): SchoolColorNames | null {
  if (!schoolColors?.trim()) {
    return null;
  }

  const names = schoolColors.trim().split(/\s+(?:and|&)\s+/i);
  if (
    names.length !== 2 ||
    names.some((name) => !name.trim() || /[,;/]/.test(name))
  ) {
    return null;
  }

  return {
    primary: names[0].trim(),
    secondary: names[1].trim(),
  };
}
