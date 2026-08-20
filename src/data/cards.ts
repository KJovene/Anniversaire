export interface CardLink {
  label: string;
  href: string;
}

export interface Activity {
  id: string;
  title: string;
  desc: string;
  links: CardLink[];
}

export const NAME = "Soeurette";

export const CARDS: Activity[] = [
  {
    id: "cuisine",
    title: "Cuisine",
    desc: "Un atelier en cuisine, les mains dans la pâte, et un repas à savourer.",
    links: [
      {
        label: "Cuisine et vous",
        href: "https://www.cuisineetvous.net/?gad_source=1&gad_campaignid=1791864376&gbraid=0AAAAACzxw4oVool5EBynoiXq5__D5zkgG&gclid=CjwKCAjwy5rUBhB5EiwAIoAtCktc6oB3Xe6nYxf1hu9opEfOMn_JKWRZxV8l3frd3dpBc9ge5UJH8xoCQnYQAvD_BwE",
      },
      {
        label: "Cuisine médiévale",
        href: "https://www.funbooker.com/fr/annonce/atelier-cuisine-medievale-a-provins-77/voir?utm_source=google_ads&utm_medium=cpc&utm_campaign=coursdecuisine&gad_source=1&gad_campaignid=20506839832&gbraid=0AAAAADDrDYAs0HPosEZ_JT9pbA6uDRcCK&gclid=CjwKCAjwy5rUBhB5EiwAIoAtCjte6-xrKxNyfJSv50T_HocTv6S_THNur08V5JvWFByWQGmMX27ZOhoCEBwQAvD_BwE",
      },
      {
        label: "Cuisine à Provins",
        href: "https://lestabliersgourmands.com/reservation/",
      },
    ],
  },
  {
    id: "ceramique",
    title: "Céramique",
    desc: "Tourner, modeler, émailler. Tu repars avec ta pièce.",
    links: [
      { label: "Bonjour Poterie", href: "https://www.bonjourpoterie.com/" },
      { label: "Atelier Créa", href: "https://www.atelierpointcrea.com/" },
    ],
  },
  {
    id: "massage",
    title: "Massage",
    desc: "Une heure où l’on ne te demande absolument rien.",
    links: [
      {
        label: "Eden des sens",
        href: "https://edendessens.com/institut-beaute-et-spa-marne-la-vallee/?srsltid=AfmBOopkIY9C7pAdR0r9ImN7y_spB6T3be2mKL0mmCKh_sh4hAZaJNUj",
      },
      {
        label: "Ki Spa",
        href: "https://www.aulagonspa.fr/massages-1-pers-1482",
      },
      { label: "Pacific Spa", href: "https://pacificspa.fr/soins-massage/" },
    ],
  },
];

export interface Gift {
  id: string;
  category: string;
  label: string;
  href: string;
}

function interleaveGifts(activities: Activity[]): Gift[] {
  const maxLinks = Math.max(...activities.map((a) => a.links.length));
  const gifts: Gift[] = [];

  for (let i = 0; i < maxLinks; i++) {
    for (const activity of activities) {
      const link = activity.links[i];
      if (link) {
        gifts.push({
          id: `${activity.id}-${i}`,
          category: activity.title,
          label: link.label,
          href: link.href,
        });
      }
    }
  }

  return gifts;
}

export const GIFTS: Gift[] = interleaveGifts(CARDS);

export const DODGE_LABELS: string[] = [
  "Rien ne me plaît",
  "Tu es sûre ?",
  "Vraiment sûre ?",
  "Il n’y a pas d’issue",
  "Et non raté",
  "Et raté encore",
  "Encore raté",
  "Il faut faire un choix en faite",
];
