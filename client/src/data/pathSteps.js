import { siteMedia } from '../config/siteMedia.js';

/**
 * 4-step editorial card data for "Your Path to Japan in Four"
 * Cohesive GSN olive/lime palette matching Our Services & AGENT.md.
 * English-only concise copy; large highlighted image at the bottom of each card.
 */

export const PATH_STEPS = [
  {
    id: 'path-step-01',
    number: '01',
    title: 'Free Counseling',
    description: 'Eligibility, budget & July/Oct 2027 school matching.',
    image: siteMedia.programs.careerCounseling.src,
    imageAlt: siteMedia.programs.careerCounseling.alt,
    imagePosition: 'object-[50%_62%]',
    // Card 01: Signature GSN Lime (#C7D936) with crisp Obsidian Ink (#14181F)
    cardBg: 'bg-gradient-to-b from-[#D4E44E] via-[#C7D936] to-[#B6C929]',
    cardBorder: 'border-[#a7b922]/55',
    numberColor: 'text-[#14181F]',
    titleColor: 'text-[#14181F]',
    descColor: 'text-[#14181F]/80',
    frameBg: 'bg-white',
    frameRing: 'ring-black/[0.08]',
    activeRing: 'ring-[#4B5B2C]/45',
  },
  {
    id: 'path-step-02',
    number: '02',
    title: 'Japanese Language',
    description: 'JLPT N5 & NAT 5Q classes (7:00 AM – 5:00 PM).',
    image: siteMedia.programs.jlptClasses.src,
    imageAlt: siteMedia.programs.jlptClasses.alt,
    imagePosition: 'object-[50%_66%]',
    // Card 02: Deep Signature GSN Olive (matching Our Services cards)
    cardBg: 'bg-gradient-to-b from-[#556633] via-[#4B5B2C] to-[#3E4C23]',
    cardBorder: 'border-[#65783E]/50',
    numberColor: 'text-[#E7F198]',
    titleColor: 'text-white',
    descColor: 'text-white/80',
    frameBg: 'bg-[#36421F]',
    frameRing: 'ring-white/18',
    activeRing: 'ring-[#C7D936]/75',
  },
  {
    id: 'path-step-03',
    number: '03',
    title: 'Admission & COE',
    description: 'Verified docs, school filing & COE tracking.',
    image: siteMedia.programs.studyInJapan.src,
    imageAlt: siteMedia.programs.studyInJapan.alt,
    imagePosition: 'object-[50%_64%]',
    // Card 03: Warm Sage-Cream GSN Surface with crisp deep olive/obsidian text
    cardBg: 'bg-gradient-to-b from-[#F1F6DE] via-[#E8F0CB] to-[#DDE9B4]',
    cardBorder: 'border-[#C7D936]/60',
    numberColor: 'text-[#3F5228]',
    titleColor: 'text-[#14181F]',
    descColor: 'text-[#3F4A2C]',
    frameBg: 'bg-white',
    frameRing: 'ring-[#4B5B2C]/12',
    activeRing: 'ring-[#738547]/55',
  },
  {
    id: 'path-step-04',
    number: '04',
    title: 'Visa & Departure',
    description: 'Embassy visa filing & pre-departure briefing.',
    image: siteMedia.whyUs.supportDeparture.src,
    imageAlt: siteMedia.whyUs.supportDeparture.alt,
    imagePosition: 'object-[54%_52%]',
    // Card 04: Rich Sage-Olive GSN Surface (matching Our Services palette)
    cardBg: 'bg-gradient-to-b from-[#738547] via-[#62733A] to-[#4E5E2D]',
    cardBorder: 'border-[#879B56]/45',
    numberColor: 'text-[#E7F198]',
    titleColor: 'text-white',
    descColor: 'text-white/85',
    frameBg: 'bg-[#435126]',
    frameRing: 'ring-white/18',
    activeRing: 'ring-[#C7D936]/75',
  },
];
