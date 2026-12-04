export const serviceGroups = [
  { title: "Weddings & bridal", intro: "Photography for the ceremonies, people and details that make your wedding yours.", items: [
    ["bridal-photography","Bridal photography"],["wedding-shoot","Wedding photography"],["pre-wedding-shoot","Pre-wedding / couple shoot"],["engagement-photography","Engagement photography"],["haldi-mehndi","Haldi, mehndi & sangeet"],["reception-photography","Reception photography"],["candid-wedding","Candid wedding photography"],["traditional-wedding","Traditional wedding photography"],["wedding-film","Wedding cinematography & films"],["destination-wedding","Destination wedding coverage"]
  ]},
  { title: "People, family & portraits", intro: "Portrait sessions for every age, milestone and personality.", items: [
    ["portrait-photography","Individual & professional portraits"],["couple-portraits","Couple photography"],["family-portraits","Family photography"],["maternity-shoot","Maternity photography"],["newborn-shoot","Newborn photography"],["baby-milestone","Baby & milestone photography"],["kids-photography","Kids & birthday portraits"],["model-portfolio","Model & actor portfolios"],["graduation","Graduation photography"],["passport-photo","Passport, visa & ID photographs"]
  ]},
  { title: "Events & celebrations", intro: "Coverage for gatherings big and small, subject to date and location availability.", items: [
    ["birthday-photography","Birthday parties"],["anniversary","Anniversary celebrations"],["corporate-events","Corporate events & conferences"],["school-events","School, college & cultural events"],["religious-events","Religious & community events"],["baby-shower","Baby showers & naming ceremonies"],["concerts","Performances & concerts"],["event-films","Event videography"]
  ]},
  { title: "Business, products & creative", intro: "Visual content for brands, shops, creators and campaigns.", items: [
    ["product-photography","Product photography"],["food-photography","Food & menu photography"],["fashion-photography","Fashion & apparel photography"],["business-headshots","Corporate headshots & team photos"],["real-estate","Property & interior photography"],["architecture","Architecture photography"],["branding-content","Branding & social media content"],["advertising","Commercial & advertising shoots"],["creative-concepts","Creative, themed & editorial shoots"]
  ]},
  { title: "Studio services & photo finishing", intro: "Ask the studio which print, editing and restoration services are currently available.", items: [
    ["photo-printing","Photo printing & enlargements"],["photo-albums","Photo albums, photobooks & frames"],["photo-restoration","Old photo restoration"],["photo-retouching","Photo retouching & background editing"],["photo-copying","Photo scanning, copying & digitisation"],["photo-gifts","Photo gifts & personalised keepsakes"]
  ]}
] as const;

export const allServices = serviceGroups.flatMap((group) => group.items.map(([slug, title]) => ({ slug, title, group: group.title })));
