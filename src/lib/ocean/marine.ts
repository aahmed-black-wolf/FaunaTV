export type MarineTaxonomy = {
  slug: string;
  animal_group: string | null;
  taxon_class: string | null;
  taxon_order: string | null;
};

const MARINE_ORDERS: ReadonlySet<string> = new Set([
  "Cetacea",
  "Sirenia",
  "Sphenisciformes",
  "Procellariiformes",
  "Octopoda",
  "Sepiida",
  "Stomatopoda",
  "Myliobatiformes",
  "Istiophoriformes",
  "Syngnathiformes",
  "Scorpaeniformes",
  "Decapoda",
]);

const MARINE_SPECIES: ReadonlySet<string> = new Set([
  "green-sea-turtle",
  "loggerhead-sea-turtle",
  "leatherback-turtle",
  "atlantic-puffin",
  "polar-bear",
  "atlantic-salmon",
  "saltwater-crocodile",
]);

export function isMarineAnimal(animal: MarineTaxonomy): boolean {
  return (
    animal.animal_group === "marine mammal" ||
    animal.taxon_class === "Chondrichthyes" ||
    (animal.taxon_order !== null && MARINE_ORDERS.has(animal.taxon_order)) ||
    MARINE_SPECIES.has(animal.slug)
  );
}

export const MARINE_CATEGORY_SLUG = "marine";

export const OCEAN_CATEGORY_SLUG = "ocean";
