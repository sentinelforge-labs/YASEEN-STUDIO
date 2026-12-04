export const serviceGroups = [
  {
    title: "Photography services",
    intro: "Three confirmed areas of photography enquiry at Yaseen Studio.",
    items: [
      ["bridal-photography", "Bridal photography"],
      ["wedding-shoot", "Wedding shoot"],
      ["newborn-shoot", "Newborn shoot"],
    ],
  },
] as const;

export const allServices = serviceGroups.flatMap((group) =>
  group.items.map(([slug, title]) => ({ slug, title, group: group.title })),
);
