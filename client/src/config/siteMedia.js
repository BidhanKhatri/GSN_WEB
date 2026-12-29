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
import gsnLogo3d from '../assets/optimized/3d_GSN_logo.webp';
import pushPinImg from '../assets/optimized/push_pin.webp';
import gsnCursorPointer from '../assets/optimized/gsn_c_p.webp';
import jpCustomTextArt from '../assets/optimized/jp_custom_text.webp';
import aboutWatermarkImg from '../assets/optimized/about_water_mark.webp';
import studentVisaImg from '../assets/optimized/sv.webp';
import sakura3dLeafImg from '../assets/optimized/sakura-3d.webp';
import maple3dLeafImg from '../assets/optimized/maple-3d-leaf.webp';
import icho3dLeafImg from '../assets/optimized/icho-3d-leaf.webp';
import bentoSageLeafImg from '../assets/optimized/bento-sage-leaf.webp';
import bentoSilkWaveImg from '../assets/optimized/bento-silk-wave.webp';
import whyKineticSculptureImg from '../assets/optimized/why-kinetic-sculpture.webp';
import whyGlassInfinityImg from '../assets/optimized/why-glass-infinity.webp';
import whyTrustHandshakeImg from '../assets/optimized/why-trust-handshake.webp';
import whyTopBackdropImg from '../assets/optimized/w_gsn_top.webp';
import whySupportDepartureImg from '../assets/optimized/why-support-departure.webp';
import whyNepalJapan3dImg from '../assets/optimized/why-nepal-japan-3d.webp';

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
    cursorPointer: {
      src: gsnCursorPointer,
      alt: '',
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
  about: {
    // Circular portrait inside the left notched "About Us" brand card
    portrait: {
      src: counselingImg,
      alt: 'Global Study Network counselors guiding a Nepali student and parents in Putalisadak, Kathmandu',
    },
    // Wide showcase card preview image inside the right Bento grid
    showcase: {
      src: jlptN5ClassImg,
      alt: 'Interactive JLPT N5 Japanese language classroom at Global Study Network Putalisadak',
    },
    // 3D globe/book brand emblem placed at top-right of About GSN section
    logo3d: {
      src: gsnLogo3d,
      alt: 'Global Study Network 3D globe and book emblem',
    },
    // Japanese cultural watermark (Mt. Fuji, pagoda, Torii, sakura) behind the About GSN left column
    watermark: {
      src: aboutWatermarkImg,
      alt: '',
    },
    // Custom stylized "Japan" wordmark artwork used inline in the About GSN heading
    japanTextArt: {
      src: jpCustomTextArt,
      alt: 'Japan',
    },
    // 3 overlapping counselor headshots shown in the "Experienced Counselors (9+)" trust badge
    counselorAvatars: [
      {
        src: counselingImg,
        alt: 'Global Study Network senior education counselor in Kathmandu',
        initials: 'AK',
        bg: 'bg-brand-panel text-brand-ink',
      },
      {
        src: gijinkokuVisaImg,
        alt: 'Global Study Network Japan visa and career counselor',
        initials: 'SP',
        bg: 'bg-sky-200 text-brand-ink',
      },
      {
        src: jlptN5ClassImg,
        alt: 'Global Study Network JLPT N5 language instructor and counselor',
        initials: 'RM',
        bg: 'bg-emerald-200 text-brand-ink',
      },
    ],
    // Real photographic #C7D936 push-pin used on the About GSN Polaroid pinboard thread
    pushPin: {
      src: pushPinImg,
      alt: '',
    },
    // Torii accent emblem inside the bottom-right dark/lime split card
    emblem: {
      src: toriGateFrame,
      alt: '',
    },
  },
  programs: {
    studyInJapan: {
      src: studyInJapanImg,
      alt: 'Nepali student preparing for July and October 2027 Study in Japan intakes',
    },
    jlptClasses: {
      src: jlptN5ClassImg,
      alt: 'Interactive JLPT N5 and NAT-TEST Japanese language classes in Putalisadak, Kathmandu',
    },
    visaGuidance: {
      src: studentVisaImg,
      alt: 'Nepali students walking on a cherry blossom campus in Tokyo after COE and student visa approval',
    },
    careerCounseling: {
      src: counselingImg,
      alt: '1-on-1 Japan study and career counseling with students and parents in Kathmandu',
    },
    sswPathway: {
      src: sswVisaImg,
      alt: 'Nepali applicant preparing for Specified Skilled Worker SSW pathway in Japan',
    },
    gijinkokuPathway: {
      src: gijinkokuVisaImg,
      alt: 'Nepali graduate preparing for Engineer and Specialist Gijinkoku work visa in Japan',
    },
    // Repeating 3-leaf foreground overlay cycle looped across Our Services cards (0: Sakura, 1: Maple, 2: Icho, ...)
    cardOverlays: [
      { id: 'service-overlay-sakura', src: sakura3dLeafImg, alt: '', flipX: false, flipY: false },
      { id: 'service-overlay-maple', src: maple3dLeafImg, alt: '', flipX: false, flipY: false },
      { id: 'service-overlay-icho', src: icho3dLeafImg, alt: '', flipX: false, flipY: false },
    ],
  },
  whyUs: {
    topBackdrop: {
      src: whyTopBackdropImg,
      alt: '',
    },
    supportDeparture: {
      src: whySupportDepartureImg,
      alt: 'Nepali student with rolling suitcase and passport departing at airport terminal as a passenger airplane takes off for Japan',
    },
    pathwayModel3d: {
      src: whyNepalJapan3dImg,
      alt: '3D architectural miniature model connecting Nepal Himalayas and stupa across a bridge to Mt. Fuji, crimson Torii gate, and a modern Japanese university campus',
    },
    sageLeafBg: {
      src: bentoSageLeafImg,
      alt: '',
    },
    silkWaveBg: {
      src: bentoSilkWaveImg,
      alt: '',
    },
    kineticSculpture: {
      src: whyKineticSculptureImg,
      alt: 'Sculptural minimalist layered head representing distinctive Japan study guidance',
    },
    glassInfinity: {
      src: whyGlassInfinityImg,
      alt: 'Frosted glass infinity emblem symbolizing continuous end-to-end student support',
    },
    trustHandshake: {
      src: whyTrustHandshakeImg,
      alt: '3D ceramic and frosted-glass handshake symbolizing mutual trust and guidance between student and counselor',
    },
    campusPortrait: {
      src: studyInJapanImg,
      alt: 'Nepali student preparing for Study in Japan with Global Study Network Putalisadak',
    },
    orbitAvatars: [
      { src: counselingImg, alt: 'Global Study Network counselor in Kathmandu' },
      { src: gijinkokuVisaImg, alt: 'Japan career and visa advisor at GSN' },
      { src: jlptN5ClassImg, alt: 'JLPT N5 Japanese language instructor at GSN' },
      { src: sswVisaImg, alt: 'SSW pathway specialist at GSN' },
      { src: studentVisaImg, alt: 'Student admissions mentor at GSN' },
    ],
  },
  videos: {
    introReel: null,
  },
};
