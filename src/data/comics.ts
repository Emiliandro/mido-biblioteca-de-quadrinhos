/**
 * Mock collection data — temporary demonstration content.
 *
 * To use the real collection later, replace the entries in `comics` below
 * (keeping the same fields) and drop cover images into `public/covers/`,
 * then set each comic's `coverImage` (e.g. "/covers/amazing-fantasy-15.jpg").
 * When `coverImage` is omitted, a generated placeholder cover is shown.
 * No component changes are needed.
 */

export interface ComicPalette {
  from: string
  to: string
  accent: string
}

export interface Comic {
  id: string
  title: string
  issue: string
  series: string
  publisher: string
  characters: string[]
  /** ISO date, e.g. "1962-08-01" */
  releaseDate: string
  writer: string
  artist: string
  synopsis: string
  condition: string
  /** Optional real cover artwork; omit for the generated placeholder cover. */
  coverImage?: string
  /** Colours used for the generated placeholder cover. */
  palette: ComicPalette
}

export const comics: Comic[] = [
  {
    id: 'action-comics-1',
    title: 'Action Comics',
    issue: '1',
    series: 'Action Comics',
    publisher: 'DC Comics',
    characters: ['Superman'],
    releaseDate: '1938-04-18',
    writer: 'Jerry Siegel',
    artist: 'Joe Shuster',
    synopsis:
      'The debut of Superman, lifting a car overhead on the cover of the issue that launched the superhero genre.',
    condition: 'Good',
    palette: { from: '#1d4e89', to: '#0d2137', accent: '#e03a2f' },
  },
  {
    id: 'detective-comics-27',
    title: 'Detective Comics',
    issue: '27',
    series: 'Detective Comics',
    publisher: 'DC Comics',
    characters: ['Batman'],
    releaseDate: '1939-05-01',
    writer: 'Bill Finger',
    artist: 'Bob Kane',
    synopsis:
      'The first appearance of the Batman, a shadowy vigilante who would become one of the most enduring characters in comics.',
    condition: 'Reader copy',
    palette: { from: '#3b3f46', to: '#14161a', accent: '#d8b93a' },
  },
  {
    id: 'amazing-fantasy-15',
    title: 'Amazing Fantasy',
    issue: '15',
    series: 'Amazing Fantasy',
    publisher: 'Marvel Comics',
    characters: ['Spider-Man', 'Peter Parker'],
    releaseDate: '1962-08-01',
    writer: 'Stan Lee',
    artist: 'Steve Ditko',
    synopsis:
      'Peter Parker is bitten by a radioactive spider and learns that with great power there must also come great responsibility.',
    condition: 'Fine',
    palette: { from: '#7a1f2b', to: '#33101a', accent: '#d8b93a' },
  },
  {
    id: 'amazing-spider-man-121',
    title: 'The Amazing Spider-Man',
    issue: '121',
    series: 'The Amazing Spider-Man',
    publisher: 'Marvel Comics',
    characters: ['Spider-Man', 'Green Goblin', 'Gwen Stacy'],
    releaseDate: '1973-06-01',
    writer: 'Gerry Conway',
    artist: 'Gil Kane',
    synopsis:
      'Spider-Man races the Green Goblin to save Gwen Stacy — one of the most influential Bronze Age storylines ever published.',
    condition: 'Very Fine',
    palette: { from: '#20504a', to: '#102825', accent: '#e07840' },
  },
  {
    id: 'incredible-hulk-181',
    title: 'The Incredible Hulk',
    issue: '181',
    series: 'The Incredible Hulk',
    publisher: 'Marvel Comics',
    characters: ['Hulk', 'Wolverine'],
    releaseDate: '1974-11-01',
    writer: 'Len Wein',
    artist: 'Herb Trimpe',
    synopsis:
      'A diminutive Canadian hopped into the fray against the Hulk and Wendigo — the first full appearance of Wolverine.',
    condition: 'Very Fine -',
    palette: { from: '#2e6b2e', to: '#17351a', accent: '#e03a2f' },
  },
  {
    id: 'x-men-94',
    title: 'The X-Men',
    issue: '94',
    series: 'X-Men',
    publisher: 'Marvel Comics',
    characters: ['Wolverine', 'Storm', 'Cyclops', 'Colossus'],
    releaseDate: '1975-08-01',
    writer: 'Chris Claremont',
    artist: 'Dave Cockrum',
    synopsis:
      'The all-new, all-different X-Men era begins as the team faces Count Nefaria and his Ani-Men aboard a flying fortress.',
    condition: 'Near Mint',
    palette: { from: '#5b2a6e', to: '#2c1238', accent: '#d8b93a' },
  },
  {
    id: 'teenage-mutant-ninja-turtles-1',
    title: 'Teenage Mutant Ninja Turtles',
    issue: '1',
    series: 'Teenage Mutant Ninja Turtles',
    publisher: 'Mirage Studios',
    characters: ['Leonardo', 'Michelangelo', 'Donatello', 'Raphael'],
    releaseDate: '1984-05-01',
    writer: 'Kevin Eastman',
    artist: 'Peter Laird',
    synopsis:
      'Four turtles mutated by a radioactive ooze train in ninjutsu under their rat sensei and emerge to battle the Foot Clan.',
    condition: 'Fine+',
    palette: { from: '#1f6b4a', to: '#0e2f20', accent: '#e07840' },
  },
  {
    id: 'sandman-1',
    title: 'The Sandman',
    issue: '1',
    series: 'The Sandman',
    publisher: 'DC Comics',
    characters: ['Dream', 'Morpheus'],
    releaseDate: '1989-01-01',
    writer: 'Neil Gaiman',
    artist: 'Sam Kieth',
    synopsis:
      'An occult ritual meant to capture Death instead imprisons her younger brother Dream, who breaks free seventy years later.',
    condition: 'Near Mint',
    palette: { from: '#2b3a67', to: '#12192e', accent: '#9db4d8' },
  },
  {
    id: 'spawn-1',
    title: 'Spawn',
    issue: '1',
    series: 'Spawn',
    publisher: 'Image Comics',
    characters: ['Spawn', 'Al Simmons'],
    releaseDate: '1992-05-01',
    writer: 'Todd McFarlane',
    artist: 'Todd McFarlane',
    synopsis:
      'Betrayed operative Al Simmons makes a deal with Hell and returns to Earth as the armored anti-hero Spawn.',
    condition: 'Near Mint',
    palette: { from: '#4a4a52', to: '#15151a', accent: '#7ac74f' },
  },
  {
    id: 'x-o-manowar-1',
    title: 'X-O Manowar',
    issue: '1',
    series: 'X-O Manowar',
    publisher: 'Valiant Comics',
    characters: ['Aric of Dacia', 'X-O Manowar'],
    releaseDate: '1992-02-01',
    writer: 'Jim Shooter',
    artist: 'Bob Layton',
    synopsis:
      'A Visigoth warrior abducted by aliens seizes their most powerful armor and fights his way back through time to Earth.',
    condition: 'Near Mint',
    palette: { from: '#7a4a1f', to: '#36200d', accent: '#d8b93a' },
  },
  {
    id: 'batman-adventures-12',
    title: 'Batman Adventures',
    issue: '12',
    series: 'Batman Adventures',
    publisher: 'DC Comics',
    characters: ['Harley Quinn', 'Batman', 'Joker'],
    releaseDate: '1993-09-01',
    writer: 'Kelley Puckett',
    artist: 'Mike Parobeck',
    synopsis:
      'Harley Quinn springs the Joker from Arkham Asylum in her first appearance in comics, following her debut on the animated series.',
    condition: 'Near Mint+',
    palette: { from: '#8e2434', to: '#3d1220', accent: '#e8e3d3' },
  },
  {
    id: 'hellboy-seed-of-destruction-1',
    title: 'Hellboy: Seed of Destruction',
    issue: '1',
    series: 'Hellboy',
    publisher: 'Dark Horse Comics',
    characters: ['Hellboy', 'Abe Sapien'],
    releaseDate: '1994-03-01',
    writer: 'Mike Mignola',
    artist: 'Mike Mignola',
    synopsis:
      'Summoned from Hell as an infant by Rasputin, Hellboy investigates the deaths of his mentor Professor Bruttenholm.',
    condition: 'Near Mint',
    palette: { from: '#6e2b1f', to: '#2b100a', accent: '#e07840' },
  },
  {
    id: 'invincible-1',
    title: 'Invincible',
    issue: '1',
    series: 'Invincible',
    publisher: 'Image Comics',
    characters: ['Invincible', 'Omni-Man'],
    releaseDate: '2003-01-01',
    writer: 'Robert Kirkman',
    artist: 'Cory Walker',
    synopsis:
      'Mark Grayson finally develops superpowers and begins training under his father, the seemingly invulnerable Omni-Man.',
    condition: 'Near Mint',
    palette: { from: '#2f6db3', to: '#173a5e', accent: '#d8e6f5' },
  },
  {
    id: 'the-walking-dead-1',
    title: 'The Walking Dead',
    issue: '1',
    series: 'The Walking Dead',
    publisher: 'Image Comics',
    characters: ['Rick Grimes'],
    releaseDate: '2003-10-01',
    writer: 'Robert Kirkman',
    artist: 'Tony Moore',
    synopsis:
      'Sheriff Rick Grimes wakes from a coma to find the world overrun by the dead and sets out to find his family.',
    condition: 'Very Fine',
    palette: { from: '#4c5548', to: '#22261f', accent: '#c9b458' },
  },
  {
    id: 'ultimate-fallout-4',
    title: 'Ultimate Fallout',
    issue: '4',
    series: 'Ultimate Comics: Fallout',
    publisher: 'Marvel Comics',
    characters: ['Spider-Man', 'Miles Morales'],
    releaseDate: '2011-08-01',
    writer: 'Brian Michael Bendis',
    artist: 'Sara Pichelli',
    synopsis:
      'In a world without Peter Parker, thirteen-year-old Miles Morales discovers the abilities of the new Spider-Man.',
    condition: 'Near Mint',
    palette: { from: '#8e2434', to: '#20131f', accent: '#2e2e3e' },
  },
  {
    id: 'saga-1',
    title: 'Saga',
    issue: '1',
    series: 'Saga',
    publisher: 'Image Comics',
    characters: ['Alana', 'Marko', 'Hazel'],
    releaseDate: '2012-03-01',
    writer: 'Brian K. Vaughan',
    artist: 'Fiona Staples',
    synopsis:
      'Two soldiers from warring worlds fall in love and have a child the universe insists should not exist.',
    condition: 'Near Mint',
    palette: { from: '#7a3b5e', to: '#36182b', accent: '#e8b4d8' },
  },
  {
    id: 'something-is-killing-the-children-1',
    title: 'Something Is Killing the Children',
    issue: '1',
    series: 'Something Is Killing the Children',
    publisher: 'BOOM! Studios',
    characters: ['Erica Slaughter'],
    releaseDate: '2019-09-01',
    writer: 'James Tynion IV',
    artist: 'Werther Dell\'Edera',
    synopsis:
      'The children of Archer\'s Peak are going missing, and monster hunter Erica Slaughter arrives to clean up the mess.',
    condition: 'Near Mint',
    palette: { from: '#33403a', to: '#141a17', accent: '#d8b93a' },
  },
  {
    id: 'black-panther-1',
    title: 'Black Panther',
    issue: '1',
    series: 'Black Panther',
    publisher: 'Marvel Comics',
    characters: ['Black Panther', 'T\'Challa'],
    releaseDate: '1977-01-01',
    writer: 'Jack Kirby',
    artist: 'Jack Kirby',
    synopsis:
      'King T\'Challa of Wakanda faces King Solomon\'s Frog as Kirby launches the Panther\'s own ongoing series.',
    condition: 'Very Fine',
    palette: { from: '#243447', to: '#0e1520', accent: '#9db4d8' },
  },
]

export const formatReleaseDate = (iso: string): string =>
  new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(`${iso}T00:00:00`))

export const decadeOf = (iso: string): string => `${Math.floor(Number(iso.slice(0, 4)) / 10) * 10}s`
