import { contacts } from "@/lib/catalogue-data";

/** wa.me link to a LOREDO boutique (Casablanca by default) with a pre-filled message. */
export function waLink(message: string, ville: "Casablanca" | "Fès" = "Casablanca") {
  const shop = contacts.find((c) => c.ville === ville) ?? contacts[0];
  return `https://wa.me/${shop.wa}?text=${encodeURIComponent(message)}`;
}

export const dh = (n: number) => `${n.toLocaleString("fr-FR")} DH`;
