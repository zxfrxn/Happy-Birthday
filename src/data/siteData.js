/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters, memories and wishes below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Replace the photo in `src/assets/orihime.jpg` (or change `person.photo`).
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Edit `memories`, `timeline`, `reasons` and `wishes`.
 *   5. Optionally change `scrapbook.title` and `scrapbook.intro`.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import portrait from '../assets/orihime.jpg';
import stamp from '../assets/love.png';
import heartLetter from '../assets/heart_letter.png';
import mewmew from '../assets/mewmew.gif';
import photo1 from '../assets/photo1.JPG';
import photo2 from '../assets/photo2.JPG';
import photo3 from '../assets/photo3.JPG';
import photo4 from '../assets/photo4.JPG';
import photo5 from '../assets/photo5.JPG';
import photo6 from '../assets/photo6.JPG';
import bookPhoto from '../assets/book.JPG';
import scrapPhoto from '../assets/scrap.JPG';


/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

export const person = {
  name: 'Zhibek',
  shortName: 'sayang',
  age: 22,
  birthday: '30 december',
  photo: portrait,
  bookCover: bookPhoto,     
  scrapCover: scrapPhoto,    
  photoAlt: 'A portrait of Zhibek',
};

export const sender = {
  name: 'Arfa',
  signature: 'Your Best Boy friend, Arfa',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: 'babe',
  date: '30 · 12 · 2026',
  greeting: `My dearest ${person.name},`,
  paragraphs: [
    'Happy 22th birthday! I hope this little letter finds you smiling in that way that makes every room feel warmer.',
    'Thank you for being the softest, bravest, most ridiculous part of my days. You turn ordinary moments into stories I want to keep forever.',
    'May this year be gentle with your heart, loud with your laughter, and full of every little thing you quietly wish for.',
  ],
  closing: 'Always in your heart,',
  signature: 'babe',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: `Dear ${person.name}`,
  coverTitle: 'Happy Birthday!',
  coverSubtitle: 'A purr-fect message just for you... 💌',
  heading: 'To You!',
  paragraphs: [
    `Happy Birthday, ${person.name} ❤️`,
    'Since we met, my life has changed for the better. You brought warmth into my heart and made my days brighter.',
    'On your birthday, I want you to know that I want you beside me, through good days and hard ones. I’ll always choose you and stand by you.',
    'You’re the reason my life feels softer and happier. Happy birthday, my love.',
  ],

  signature: sender.signature,
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  'I’m so lucky to have met you.',
  'You make my ordinary days feel special.',
  'Your smile is my favourite place to look.',
  'I feel at home whenever I’m with you.',
  'You’re the first person I want to tell everything.',
  'Your laugh can fix my worst day.',
  'I love the way your heart cares for people.',
  'Life is softer and brighter with you in it.',
  'I’m so proud of the person you are.',
  'I’d choose you again, every single time.',
  'Happy birthday, my love. I’m lucky to have you.',
];


/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

export const home = {
  greeting: `Dear ${person.name}`,
  date: person.birthday,
  letterButton: `Click Here ${person.name}`,
  notesButton: `From ${sender.name}`,
  scrapbookLabel: 'Our Scrapbook',
};

/* ---------------------------------------------------------------------------
 * 6. Scrapbook: memories
 * ------------------------------------------------------------------------ */

export const memories = [
  {
    title: 'The first of our journey',
    date: 'Where it all began',
    caption: 'The day i asked you to be my gf.',
    image: photo1,
    imageAlt: 'Our photo',
    imageFit: 'cover',
  },
  {
    title: '1 year ago',
    date: 'Last year birthday',
    caption: 'The day we celebrate your birthday and bring you back into my life.',
    image: photo2,
    imageAlt: 'Our photo',
    imageFit: 'cover',
  },
  {
    title: 'You + me',
    date: 'Our favourite equation',
    caption: 'Two little cats, one very big feeling. It has always been us.',
    image: photo3,
    imageAlt: 'Our photo',
    imageFit: 'cover',
  },
  {
    title: 'Bali trip',
    date: 'the one place on your wishlist',
    caption: 'Watching the sunrise on a mountain was an unforgettable moment.',
    image: photo4,
    imageAlt: 'Our photo',
    imageFit: 'cover',
  },
  {
    title: 'Shanghai',
    date: 'Nihao fine shyt',
    caption: 'Our first internation trip(not malaysia).',
    image: photo5,
    imageAlt: 'Our photo',
    imageFit: 'cover',
  },
  {
    title: 'Your main-character era',
    date: `Turning ${person.age}`,
    caption: 'You will always be the main character in my life kk.',
    image: photo6,
    imageAlt: 'Our photo',
    imageFit: 'cover',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: timeline
 * ------------------------------------------------------------------------ */

export const timeline = [
  {
    date: 'Day one',
    title: 'The first hello',
    text: 'One message. No idea that it would become the start of something I would want to remember forever.',
  },
  {
    date: 'Soon after',
    title: 'Constant dates and knowing you',
    text: 'Took me a month to realize that i need you in my life forever.',
  },
  {
    date: 'Somewhere in between',
    title: 'The ups and downs',
    text: 'Exploring and experiencing with you,there was ups and downs but it was all worth it.',
  },
  {
    date: 'A favourite chapter',
    title: '"Us"',
    text: 'Our story is my favourite chapter, and I can’t wait to write the next one with you.',
  },
  {
    date: person.birthday,
    title: `Today — your ${person.age}nd birthday`,
    text: 'And here we are: celebrating you, the person who made all of these little moments add up to something beautiful.',
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

export const reasons = [
  {
    front: 'Your smile',
    back: 'It arrives before you even say a word — and somehow fixes the whole day.',
  },
  {
    front: 'Your laugh',
    back: 'Loud, ridiculous, contagious. My favourite sound in any room.',
  },
  {
    front: 'Your kindness',
    back: 'You notice the little things people need before they even ask.',
  },
  {
    front: 'Your strength',
    back: 'You keep going, keep growing, keep becoming — and you make it look beautiful.',
  },
  {
    front: 'Your presence',
    back: 'Everything feels calmer, softer, and a little more like home when you are around.',
  },
  {
    front: 'Your dreams',
    back: 'The way you light up when you talk about them is proof that the future is lucky to have you.',
  },
  {
    front: 'Your care',
    back: 'You make me feel looked after, even in the smallest ways.',
  },
  {
    front: 'Your silly side',
    back: 'You can turn the most boring day into something I laugh about later.',
  },
  {
    front: 'Just you',
    back: 'Nobody else could ever feel like home the way you do.',
  },
];

export const wishes = [
  'Celebrating Eid in Malaysia with my friends and family.',
  'Going on dates every weekend during our university days.',
  'Going on road trips with you.',
  'Exploring the world with you.',
  'Even when we argue, kkkk.',
  'Celebrating your graduation with your mom and brother.',
  'Experiencing the jungle life in Bali.',
  'Going on a hike with you.',
];


/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: 'Our Scrapbook',
  intro:
    'Some people are made of moments. This is a handful of mine with you — the memories, the tiny milestones, the wishes, and the stickers I could not resist.',
  footer: 'Made with love, a little bit of code, and far too many stickers.',
};
