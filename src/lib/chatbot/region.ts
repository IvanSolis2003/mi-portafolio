const PAISES_SIN_PLAN_GRATUITO = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT",
  "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "AX", "GF", "GP", "MQ", "MF", "RE", "YT",
  "IS", "LI", "NO",
  "CH", "GB",
]);

export function regionDisponible(request: Request): boolean {
  const pais = request.headers.get("x-vercel-ip-country")?.trim().toUpperCase();
  return !pais || !PAISES_SIN_PLAN_GRATUITO.has(pais);
}
