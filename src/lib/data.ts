export type Drink = { name: string; desc: string; price: number; img: string };
export type Product = Drink;

export const FRAME_COUNT = 121;
export const FILM_SECONDS = 10;
export const frameSrc = (i: number) => `/frames/f_${String(i).padStart(3, "0")}.jpg`;

/** Fenêtres de progression [début, fin] du scroll du film pour chaque texte. */
export const BEAT_WINDOWS: [number, number][] = [
  [0, 0.1],
  [0.13, 0.3],
  [0.36, 0.56],
  [0.62, 0.82],
  [0.88, 1.01],
];

export const DRINKS: Drink[] = [
  { name: "Iced latte", desc: "Matcha double, lait d'avoine", price: 5.6, img: "latte" },
  { name: "Strawberry cloud", desc: "Fraise maison, lait, matcha", price: 6.4, img: "strawberry" },
  { name: "Matcha tonic", desc: "Tonic, citron vert, matcha", price: 5.9, img: "tonic" },
  { name: "À emporter", desc: "Verre consigné, −10 % au retour", price: 16, img: "street" },
];

export const PRODUCTS: Product[] = [
  { name: "Matcha de cérémonie", desc: "Uji · boîte de 30 g", price: 24, img: "tin" },
  { name: "Kit du rituel", desc: "Chasen, bol noir, cuillère", price: 39, img: "whisk" },
  { name: "Verre icemat", desc: "47 cl · paille inox", price: 16, img: "street" },
];

export type RitualStep = { n: string; label: string; title: string; accent: string; text: string; chips: string[]; img: string; alt: string };

export const RITUAL: RitualStep[] = [
  {
    n: "04", label: "04 · l'ombre", title: "trois semaines", accent: "à l'ombre.",
    text: "Avant la récolte, les théiers d'Uji passent sous filet. Moins de soleil, plus de douceur : l'amertume recule, le vert devient profond.",
    chips: ["Uji, Kyoto", "Récolte de printemps"], img: "field", alt: "Rangs de théiers couverts de filets d'ombrage à Uji, au lever du jour",
  },
  {
    n: "05", label: "05 · la meule", title: "moulu", accent: "à la pierre.",
    text: "Les feuilles sont moulues lentement à la meule de granit. Une poudre si fine qu'elle se dissout sans un grain, même dans l'eau froide.",
    chips: ["Meule de granit", "Lots de 30 g"], img: "macro", alt: "Matcha vert vif en poudre posé sur un bloc de glace",
  },
  {
    n: "06", label: "06 · le geste", title: "fouetté", accent: "à la minute.",
    text: "Chaque verre commence au chasen, à 75 °C, jusqu'à la mousse fine. Jamais préparé à l'avance, jamais de poudre prémélangée.",
    chips: ["Chasen en bambou", "Eau à 75 °C"], img: "whisk", alt: "Deux mains fouettent du matcha au chasen dans un bol noir",
  },
];

export const eur = (n: number) => n.toFixed(2).replace(".", ",") + " €";
