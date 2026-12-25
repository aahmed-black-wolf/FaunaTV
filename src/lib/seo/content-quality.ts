const NO_ADS_PATH_PREFIXES = ["legend", "ocean", "world", "category", "animals", "compare"] as const;

const NO_ADS_PATH = new RegExp(`^/(en/)?(${NO_ADS_PATH_PREFIXES.join("|")})/.`);

export function adsAllowedOnPath(pathname: string): boolean {
  return !NO_ADS_PATH.test(pathname);
}
