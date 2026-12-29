// Alt, der afhænger af navn og domæne, står her. Skift det ét sted.
export const site = {
  name: 'Sekvens',
  wordmark: 'sekvens',
  tagline: 'peptider uden hype',
  description:
    'Sekvens er et uafhængigt dansk medie om peptider. Vi holder påstandene op mod forskningen og viser dig, hvor oplysningerne kommer fra.',
  // peptiden.dk sender videre til www, så www er den rigtige adresse. NEXT_PUBLIC_SITE_URL kan overskrive den.
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.peptiden.dk',
  // Sæt til formularens adresse hos din nyhedsbrevsudbyder. Tom = formularen viser "åbner snart".
  newsletterAction: process.env.NEXT_PUBLIC_NEWSLETTER_ACTION || '',
  vision: 'Du skal kunne se, hvad vi faktisk ved om virkning og risiko, før du tager stilling til peptider.',
  mission: 'Vi samler det nye om peptider ét sted og tjekker påstandene mod forskningen.',
};

export const statuses = {
  'ikke-godkendt': { label: 'Ikke godkendt', tone: 'pink' },
  doping: { label: 'Doping', tone: 'green' },
  receptpligtig: { label: 'Receptpligtig', tone: 'yellow' },
  ny: { label: 'Ny på radaren', tone: 'lilac' },
};
