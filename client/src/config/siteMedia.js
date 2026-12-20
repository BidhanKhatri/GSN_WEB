import gsnLogo from '../assets/optimized/GSN_LOGO.webp';
import heroImg1 from '../assets/optimized/hero_img1.webp';
import heroBg1 from '../assets/optimized/hero_bg_1.webp';
import heroBg2 from '../assets/optimized/hero_bg_2.webp';
import heroBgLayer from '../assets/optimized/hero_bg_layer2.webp';
import toriGateFrame from '../assets/optimized/tori_gate.webp';
import studyInJapanImg from '../assets/optimized/st_in_jp.webp';
import sswVisaImg from '../assets/optimized/ssw_visa.webp';
import gijinkokuVisaImg from '../assets/optimized/g_visa.webp';
import jlptN5ClassImg from '../assets/optimized/n5_class.webp';
import counselingImg from '../assets/optimized/c.webp';

const heroCutoutSlides = [
  {
    id: 'study-japan',
    src: heroImg1,
    alt: 'Student in kimono holding Minna no Nihongo textbook for Study in Japan and JLPT N5 classes',
    label: 'Study in Japan & JLPT N5',
  },
  {
    id: 'ssw-japan',
    src: heroBg1,
    alt: 'Nepali professional in Japan SSW Specified Skilled Worker career pathway',
    label: 'SSW Pathway in Japan',
  },
  {
    id: 'engineer-japan',
    src: heroBg2,
    alt: 'Nepali software and systems engineer working in Japan after graduation',
    label: 'Career & Engineer Visa',
  },
];

/**
 * Centralized media configuration for homepage & section image/video slots.
 */
export const siteMedia = {
  brand: {
    logo: {
      src: gsnLogo,
      alt: 'Global Study Network Pvt. Ltd. — Education Consultancy',
    },
  },
  hero: {
    // Auto-rotating transparent PNG cutout slides (overflows top of #C7D936 panel, flush at bottom)
    cutoutSlides: heroCutoutSlides,
    // Primary fallback single cutout reference
    cutoutImage: heroCutoutSlides[0],
    // Decorative brushstroke layer placed directly behind the hero cutout image (lower z-index)
    cutoutBgLayer: {
      src: heroBgLayer,
      alt: '',
    },
    // Right-hand "Featured Program" Torii gate border frame & 5-slide program showcase (3:4 portrait)
    featuredCardFrame: {
      src: toriGateFrame,
      alt: '',
    },
    featuredCardImage: {
      src: studyInJapanImg,
      alt: 'Study in Japan student visa pathway at Global Study Network',
    },
    featuredProgramImages: {
      studyInJapan: studyInJapanImg,
      sswPathway: sswVisaImg,
      gijinkokuPathway: gijinkokuVisaImg,
      jlptN5FastTrack: jlptN5ClassImg,
      careerCounseling: counselingImg,
    },
    // 4 overlapping circular student avatars inside the bottom-left 5-star trust card
    studentAvatars: [
      { src: null, initials: 'AS', bg: 'bg-amber-400 text-brand-primary' },
      { src: null, initials: 'SG', bg: 'bg-sky-300 text-brand-primary' },
      { src: null, initials: 'RK', bg: 'bg-rose-300 text-brand-primary' },
      { src: null, initials: 'PM', bg: 'bg-emerald-300 text-brand-primary' },
    ],
  },
  programs: {
    studyInJapan: {
      src: null,
      alt: 'Tokyo cityscape and university campus for July and October 2027 intakes',
    },
    jlptClasses: {
      src: null,
      alt: 'Interactive JLPT N5 Japanese language class in Kathmandu',
    },
    visaGuidance: {
      src: null,
      alt: 'One-on-one COE and student visa documentation counseling',
    },
  },
  videos: {
    introReel: null,
  },
};
