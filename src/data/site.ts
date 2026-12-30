import type { ImageMetadata } from 'astro';
import elisa from '../assets/board/elisa-mcentee.png';
import alex from '../assets/board/alex-blutinger.png';
import emily from '../assets/board/emily-dozeman.png';
import phil from '../assets/board/phil-hyndman.png';
import tara from '../assets/board/tara-bellis.png';
import raluca from '../assets/board/raluca-popa.png';

export const links = {
  appStore: 'https://apps.apple.com/app/id1567008819',
  /** App Store Connect Provider Token (`pt`) for App Analytics campaign links (public, not a secret). */
  appStoreProviderToken: '120490103',
  googlePlay: 'https://play.google.com/store/apps/details?id=vet.gemma.app',
  email: 'hello@gemma.vet',
  instagram: 'https://www.instagram.com/gemma_vet/',
  x: 'https://x.com/gemma_vet',
};

export const company = {
  legalName: 'Espresoh Tech LLC',
  location: 'Washington, D.C.',
};

/** Shared GA4 web stream Measurement ID (matches gemma-app web on app.gemma.vet). */
export const gaMeasurementId = 'G-JFXER1MP6Z';

export const nav = [
  { label: 'For vet teams', href: '/vets/' },
  { label: 'For pet parents', href: '/pet-parents/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

/** Aggregate, non-identifying production totals (Dec 2026). Update periodically. */
export const stats = [
  { value: '28,000+', label: 'pet visits shared' },
  { value: '63,000+', label: 'photo, video & text updates' },
];

export type Testimonial = { quote: string; author: string };

/** Pet-parent messages received by clinics using Gemma (carried over from the original site). */
export const testimonials: Testimonial[] = [
  {
    quote:
      'Thank you so much for helping us navigate what was one of the most traumatic days we have personally experienced. The thorough updates and pictures and videos brought us so much peace. We love the video of him eating and all of you showing him so much support and love. We’ve watched it so many times!',
    author: 'Zoe',
  },
  {
    quote:
      'It was great to have a connection with Beau since we weren’t able to visit. This was a helpful tool for staying in touch!',
    author: 'Joseph E.',
  },
  {
    quote:
      'I love the fact that you send pictures and videos of our beloved pets. So appreciative of the kindness you have for all animals under your care.',
    author: 'Barbara R.',
  },
  {
    quote:
      'I deeply appreciate the gesture of sending me a photo about my baby’s status. It’s good to know that he is in good hands.',
    author: 'Joana O.',
  },
  {
    quote: 'Really amazing staff. Your skills and dedication are superlative.',
    author: 'Lisa W.',
  },
];

export type Advisor = {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  organization: string;
  photo: ImageMetadata;
  quote: string;
  bio: string;
};

export const board: Advisor[] = [
  {
    slug: 'alex-blutinger',
    name: 'Alex Blutinger',
    credentials: 'VMD, DACVECC',
    role: 'Senior Medical Director',
    organization: 'Veterinary Emergency Group',
    photo: alex,
    quote:
      'Gemma has been a game-changer for me. It allows me to focus more on patient care while providing peace of mind to pet owners who can actually see how their pet is doing, in the easiest way possible, using my mobile phone.',
    bio: 'Alex Blutinger obtained his BS in Biology, Neuroscience, and Italian at Brandeis University before completing his VMD at the University of Pennsylvania in 2015. He completed a rotating internship at BluePearl Veterinary Partners in New York City, followed by a small animal emergency and critical care residency at the Animal Medical Center in Manhattan in 2019. After three years as a staff criticalist at BluePearl in NYC, he joined Veterinary Emergency Group (VEG), where he serves as Senior Medical Director for the White Plains, NY and Greenwich, CT hospitals. He lectures nationally, contributes to Clinician’s Brief and Plumb’s (serving as Toxicology Section Editor for Plumb’s Pro), and serves as a trail veterinarian for the Iditarod in Alaska. Outside of veterinary medicine, Alex is an avid surfer and runner and performs as a music producer and DJ.',
  },
  {
    slug: 'elisa-mcentee',
    name: 'Elisa McEntee',
    credentials: 'DVM, DACVIM (SAIM)',
    role: 'Internal Medicine Specialist',
    organization: 'Red Bank Veterinary Hospital',
    photo: elisa,
    quote:
      'Gemma is the easiest way to keep owners in the loop on their pet’s care. Nothing comes close. It’s a multimedia record of patients that brings families so much joy.',
    bio: 'Elisa earned her BA from UC Berkeley and graduated from the UC Davis School of Veterinary Medicine in 2016, before moving to New York City for a small animal rotating internship and Small Animal Internal Medicine residency at the Animal Medical Center in Manhattan (2016–2020). After practicing as a staff internist at BluePearl Langhorne from 2020 to 2022, she joined Red Bank Veterinary Hospital in Tinton Falls, New Jersey. Professionally, Elisa enjoys gastrointestinal, hematologic, infectious, and immune-mediated diseases.',
  },
  {
    slug: 'emily-dozeman',
    name: 'Emily Dozeman',
    credentials: 'DVM, DACVECC',
    role: 'Co-Founder & Co-Head of Critical Care',
    organization: 'Philadelphia Animal Specialty & Emergency',
    photo: emily,
    quote:
      'Gemma has revolutionized the way I communicate with pet owners and my team. The app was incredibly easy to integrate into my day-to-day and the benefits were reaped almost immediately. Families feel close to their pets even when they are away!',
    bio: 'Emily Dozeman is a board-certified emergency and critical care specialist, co-founder, managing partner, and Co-Head of Critical Care at Philadelphia Animal Specialty & Emergency (PASE). She earned a Bachelor of Science in Animal Science and a DVM at The Ohio State University, completed a small animal rotating medicine and surgery internship at VCA SouthPaws in Fairfax, VA, and worked as an emergency doctor in Chicago before completing a three-year residency at the Animal Medical Center in NYC. Her particular interests include polytrauma, sepsis, and transfusion medicine.',
  },
  {
    slug: 'tara-bellis',
    name: 'Tara Bellis',
    credentials: 'BVetMed, MRCVS, DACVECC',
    role: 'Associate Professor, Emergency & Critical Care',
    organization: 'Long Island University',
    photo: tara,
    quote:
      'Gemma has become an essential tool for my client communication. It reduces the amount of phone calls I receive each day, allowing me to primarily focus on pet care. I’ve quickly learned that, for pet owners, a picture is worth a thousand words.',
    bio: 'Tara Bellis graduated from the Royal Veterinary College in 2007, completed a rotating internship there, and practiced emergency medicine in the UK before moving to New York City for an Emergency and Critical Care residency at BluePearl in Manhattan, becoming a Diplomate of ACVECC in 2015. She later co-directed an ECC residency program in NYC, served on the ACVECC exam committee, and held leadership roles as Medical Director at Garden State Veterinary Services and Regional Medical Director for VCA overseeing more than 70 hospitals across New York and New Jersey. She is now Associate Professor of Veterinary Clinical Sciences at Long Island University’s Lewyt College of Veterinary Medicine and a teleconsultant for Veterinary Emergency Group.',
  },
  {
    slug: 'phil-hyndman',
    name: 'Phil Hyndman',
    credentials: 'BVSc, MVM, DACVS-SA',
    role: 'Registered Specialist in Surgery',
    organization: 'Animal Referral Centre (ARC)',
    photo: phil,
    quote:
      'A simple photo or video of my patients makes owners happier and more engaged. It’s a brilliant tool. I can spend more time delivering quality care.',
    bio: 'Phil earned his Bachelor of Veterinary Science from Massey University in 2012 and began his career in rural New Zealand before pursuing specialist surgical training. Over the next six years he completed two rotating internships, a surgical internship, and a Master of Veterinary Medicine, followed by a surgical residency at the Animal Medical Center in Manhattan to become a Diplomate of the American College of Veterinary Surgeons (Small Animal). After practicing as a specialist surgeon in Canada, he returned to New Zealand and joined the specialist surgery team at Animal Referral Centre (ARC) in Auckland.',
  },
  {
    slug: 'raluca-popa',
    name: 'Raluca Popa',
    credentials: '',
    role: 'Director of Strategic Partnerships',
    organization: '[e-spres-oh]',
    photo: raluca,
    quote:
      'When vets asked for our help to solve the breakdown in client communication and fight the burnout triggered by the increased patient influx, we knew we could augment their time through technology. After speaking with dozens of critical care specialists and listening to their needs, we built Gemma.',
    bio: 'Raluca has spent most of her professional life in journalism and technology, working with leading technology players in the US and Europe. As Director of Strategic Partnerships at [e-spres-oh] she provides strategic marketing expertise and project planning. She previously served as Chief Operating Officer of the Institute for Education, a DC-based mission-driven organization, and as Editor-in-Chief of IFE magazine, interviewing ambassadors, Nobel Prize winners, and tech innovators in the nation’s capital. Earlier, she was a Washington, D.C. news correspondent for an international press agency. Raluca holds an M.A. in Management in Media Institutions from the University of Bucharest and speaks English, Spanish, and Romanian.',
  },
];

export type Faq = { q: string; a: string };

export const vetFaqs: Faq[] = [
  {
    q: 'How long does it take to get my team started?',
    a: 'Minutes. Download Gemma Vet, sign in with your mobile number, create your clinic team, and share your invite link or 4-character team code with colleagues — or link departments in the same hospital to transfer active patients. There is no clinic computer setup and no IT integration project.',
  },
  {
    q: 'Do pet parents need to download anything?',
    a: 'No. Every update reaches pet parents as a private text-message link that opens in any browser. Pet parents who prefer can install the free Gemma Vet app to get push notifications instead of texts.',
  },
  {
    q: 'Can I keep referring veterinarians in the loop?',
    a: 'Yes. Add the referring vet’s email to a patient and Gemma sends them a digest of the latest photos, videos and notes, so care stays coordinated after the visit.',
  },
  {
    q: 'Is it secure?',
    a: 'All traffic is encrypted in transit (HTTPS/TLS), databases and media storage are encrypted at rest, and access is limited to your clinic team and the pet parents you add. We never sell data or run ad tracking.',
  },
];

export const petParentFaqs: Faq[] = [
  {
    q: 'Do I need to install an app?',
    a: 'No. When your clinic posts an update, you get a text with a private link — just tap it to see photos, videos and notes in your browser. If you’d like push notifications and a history of all your pet’s visits, you can download the free Gemma Vet app.',
  },
  {
    q: 'Is Gemma free for pet parents?',
    a: 'Yes. Following your pet’s updates and using the Gemma Vet app are free. Standard message and data rates from your carrier may apply to text messages.',
  },
  {
    q: 'Can my family follow along too?',
    a: 'Yes. Tap Share on your pet’s timeline or any update to send the private link to family and friends — anyone who opens it in the free Gemma Vet app can follow along with push notifications — or ask your clinic to add each co-owner’s mobile number.',
  },
  {
    q: 'How do I stop text messages?',
    a: 'Install the free Gemma Vet app, sign in with the same mobile number and turn on notifications to receive updates by push instead of SMS. To opt out of texts or stop updates altogether, reply STOP to any text message, ask your clinic to remove your phone number from the visit, or email hello@gemma.vet.',
  },
  {
    q: 'I have a question about my pet’s health. Who do I contact?',
    a: 'Please call your veterinary clinic directly. Gemma delivers updates from your care team but can’t answer medical questions.',
  },
];
