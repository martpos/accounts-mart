export function maskEmail(email: string): string {
  const [localPart, domain] = email.split("@");

  if (localPart.length <= 4) {
    return "****@" + domain;
  }

  const visiblePart =
    localPart.substring(0, 2) +
    "********" +
    localPart.substring(localPart.length - 2);
  return visiblePart + "@" + domain;
}
