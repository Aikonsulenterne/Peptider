// Alt, der afhænger af navn og domæne, står her. Skift det ét sted.
export const site = {
  name: 'Sekvens',
  wordmark: 'sekvens',
  tagline: 'peptider uden hype',
  description:
    'Sekvens er et uafhængigt dansk medie om peptider. Vi holder påstandene op mod forskningen og viser dig, hvor oplysningerne kommer fra.',
  // peptiden.dk sender videre til www, så www er den rigtige adresse. NEXT_PUBLIC_SITE_URL kan overskrive den.
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.peptiden.dk',
  // Vises på "Om os". Tom = afsnittet om fejl skjules.
  contactEmail: 'kontakt@peptiden.dk',
  // Fulde navn på den ansvarlige. Vises på "Om os" og /privatliv. Tom = begge dele er skjult.
  responsible: '',
  // Sæt til formularens adresse hos din nyhedsbrevsudbyder. Tom = formularen viser "åbner snart".
  newsletterAction: process.env.NEXT_PUBLIC_NEWSLETTER_ACTION || '',
  vision: 'Du skal kunne se, hvad vi faktisk ved om virkning og risiko, før du tager stilling til peptider.',
  mission: 'Vi samler det nye om peptider ét sted og tjekker påstandene mod forskningen.',
};

export const statuses = {
  'ikke-godkendt': { label: 'Ikke godkendt', tone: 'pink' },
  doping: { label: 'Doping', tone: 'green' },
  receptpligtig: { label: 'Receptpligtig', tone: 'yellow' },
  'godkendt-usa': { label: 'Kun godkendt i USA', tone: 'lilac' },
  ny: { label: 'Ny på radaren', tone: 'lilac' },
};

// Hvor godt et stof er undersøgt. Siger intet om, hvorvidt det virker eller er sikkert.
export const evidenceLevels = {
  1: { label: 'Celler og dyr', text: 'Vi har ikke fundet resultater fra forsøg med mennesker.' },
  2: { label: 'Små forsøg med mennesker', text: 'Der er få og små forsøg. De kan ikke give et sikkert svar.' },
  3: { label: 'Store forsøg med mennesker', text: 'Tusindvis af mennesker har deltaget i forsøg.' },
};
