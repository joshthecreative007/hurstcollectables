// Hand-added comics that are not in the CLZ export behind data.js.
// Kept in a separate file so regenerating data.js never wipes them.
// Mark an item sold by deleting its entry (or setting quantity to "0").
(function () {
  const p = n => `assets/miller/${n}.jpg`;
  const list = (prefix, count) => Array.from({ length: count - 1 }, (_, i) => p(`${prefix}_${i + 2}`)).join('|');

  const EXTRAS = [
    {
      sku: 'FM-SINCITY-1993',
      series: 'Sin City 1st Edition TPB, SIGNED & SKETCHED by Frank Miller (1993 Tour)',
      issue: '',
      story_title: 'The Hard Goodbye',
      publisher: 'Dark Horse Comics',
      cover_date: 'Jan 1993',
      edition: '1st Edition, in signed 1993 Sin City Tour sleeve',
      story_arc: 'Signed, inscribed and sketched',
      grade: 'Signed + original Marv sketch',
      genre: 'Crime, Noir',
      format: 'Trade Paperback',
      upc: '9781878574596',
      price: '995.00',
      quantity: '1',
      condition_id: 'USED',
      photo_url: p('sincity_1'),
      photo_urls: list('sincity', 7),
      listing_type: 'raw',
      grading_company: '',
      cert_number: '',
      id: 'FM-SINCITY-1993',
      series_slug: 'sin-city',
      synopsis: 'Signed in person by Frank Miller (1957–2026) on the 1993 Sin City Tour. Includes the original tour sleeve signed in red, a custom inscription ("This comic belongs to Ian. Don\'t touch it.") dated 1.21.93, and an original ink head sketch of Marv. One of a kind. No third-party COA.'
    },
    {
      sku: 'FM-DKR-SET',
      series: 'Batman: The Dark Knight Returns (Complete Set) + Batman: Year One TPB',
      issue: '1-4',
      story_title: 'The Dark Knight Returns / Year One',
      publisher: 'DC Comics',
      cover_date: '1986',
      edition: 'Original prestige format',
      story_arc: '1st appearance of Carrie Kelley',
      grade: 'Book One worn; Books 2–4 nicer',
      genre: 'Super-Heroes',
      format: 'Lot of 5',
      upc: '',
      price: '249.00',
      quantity: '1',
      condition_id: 'USED',
      photo_url: p('dkr_1'),
      photo_urls: list('dkr', 8),
      listing_type: 'raw',
      grading_company: '',
      cert_number: '',
      id: 'FM-DKR-SET',
      series_slug: 'batman-the-dark-knight-returns',
      synopsis: 'The complete 1986 original series by Frank Miller with Klaus Janson and Lynn Varley: Book One (1st Carrie Kelley Robin), Book Two, Book Three (death of the Joker) and Book Four (Batman vs. Superman), plus the Batman: Year One trade paperback (DC, 1988). Raw. Book One shows spine stress and wear; Year One has a small price sticker.'
    },
    {
      sku: 'FM-DKR1-FOIL-CGC98',
      series: 'Batman: The Dark Knight Returns',
      issue: '1',
      story_title: 'Foil Edition "Virgin" Cover',
      publisher: 'DC Comics',
      cover_date: 'Nov 2018',
      edition: 'Foil Edition, Virgin cover (custom variant)',
      story_arc: '',
      grade: '9.8 Near Mint/Mint',
      genre: 'Super-Heroes',
      format: 'Comic',
      upc: '',
      price: '199.00',
      quantity: '1',
      condition_id: 'USED',
      photo_url: p('cgc_1'),
      photo_urls: list('cgc', 4),
      listing_type: 'slab',
      grading_company: 'CGC',
      cert_number: '2008018025',
      id: 'FM-DKR1-FOIL-CGC98',
      series_slug: 'batman-the-dark-knight-returns',
      synopsis: "Frank Miller's iconic lightning-bolt cover in full foil with no trade dress. CGC Universal 9.8, White Pages."
    },
    {
      sku: 'FM-RONIN-1-2',
      series: "Frank Miller's Ronin (Book One & Book Two)",
      issue: '1-2',
      story_title: 'Ronin',
      publisher: 'DC Comics',
      cover_date: 'Jul–Sep 1983',
      edition: 'Original prestige format',
      story_arc: '1st appearance of Ronin, Billy Challas and Agat',
      grade: 'Near Mint',
      genre: 'Science Fiction, Samurai',
      format: 'Lot of 2',
      upc: '',
      price: '34.99',
      quantity: '1',
      condition_id: 'USED',
      photo_url: p('ronin_1'),
      photo_urls: list('ronin', 5),
      listing_type: 'raw',
      grading_company: '',
      cert_number: '',
      id: 'FM-RONIN-1-2',
      series_slug: 'ronin',
      synopsis: "Book One and Book Two of Frank Miller's 1983 samurai/cyberpunk series. Raw, ungraded, Near Mint. Bagged and boarded."
    }
  ];

  EXTRAS.forEach((i, n) => { i.featured = n + 1; });
  INVENTORY.unshift(...EXTRAS.filter(i => i.quantity !== '0'));
})();
