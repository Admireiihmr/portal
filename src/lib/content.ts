export const PHOTOS: { src: string; caption: string; wide?: boolean }[] = [
  { src: "fd-16th.jpg", caption: "16th Foundation Day" },
  { src: "campus-entrance.jpg", caption: "IIHMR Bangalore campus", wide: true },
  { src: "fd-2025.jpg", caption: "Foundation Day & Alumni Meet 2025" },
  { src: "admire-symposium-2.jpg", caption: "ADMIRE Digital Health Symposium" },
  { src: "campus-group.jpg", caption: "Students on campus" },
  { src: "fd-2016.jpg", caption: "Foundation Day 2016" },
  { src: "admire-symposium-1.jpg", caption: "ADMIRE Digital Health Symposium" },
  { src: "campus-event.jpg", caption: "Campus event" },
  { src: "library.jpg", caption: "The IIHMR library" },
];


export const KEY_DATES = [
  { date: "9 December 2026", t: "Submission deadline" },
  { date: "14 December 2026", t: "1st round results" },
  { date: "19 December 2026", t: "Final 15 students present on Foundation Day" },
];

/** Approvals and accreditations, as shown on the IIHMR Bangalore website. */
export const ACCREDITATIONS = [
  { file: "aicte.jpg", name: "AICTE – All India Council for Technical Education" },
  { file: "nba.jpg", name: "NBA – National Board of Accreditation" },
  { file: "aiu.jpg", name: "AIU – Association of Indian Universities" },
  { file: "nabet.jpg", name: "NABET" },
  { file: "naac.png", name: "NAAC – Accredited with Grade A" },
];

export const SUBMISSION_GUIDELINES = [
  { k: "Font", v: "Times New Roman" },
  { k: "Font Size", v: "12 pt" },
  { k: "Line Spacing", v: "1.5" },
  { k: "Alignment", v: "Justified" },
  { k: "Abstract", v: "Not more than 250 words, with 4–5 keywords" },
];

export const STEPS = [
  { t: "Have an Idea", d: "Identify a relevant healthcare challenge and a creative solution." },
  { t: "Submit Your Prototype", d: "Fill in your details and upload your abstract.", date: "Deadline: 9 December 2026", guidelines: true },
  { t: "Initial Screening", d: "Submissions are checked for completeness and eligibility." },
  { t: "Expert Review", d: "Domain experts evaluate each prototype and select the best ideas." },
  { t: "Shortlist of 15", d: "The top 15 ideas are selected to present on Foundation Day.", date: "Results: 14 December 2026" },
  { t: "Prepare Your Pitch", d: "Create a PPT, poster or video covering your problem, idea and impact." },
  { t: "Present on Foundation Day", d: "The 15 shortlisted students present their ideas to the expert panel.", date: "19 December 2026" },
  { t: "Awards & Recognition", d: "Three winners are announced, with certificates for all presenters." },
];

export const FAQ = [
  { q: "What are the important dates?", a: "Submission deadline: 9 December 2026. 1st round results: 14 December 2026. The final 15 shortlisted students present on Foundation Day, 19 December 2026." },
  { q: "Who can take part?", a: "Any current IIHMR Bangalore student, first or second year. The event is not open to external participants." },
  { q: "Can I submit as a team?", a: "No. Entries are individual and there is a single presenter. You can list your contributors and they will be acknowledged, but the certificate is issued only in the presenter's name." },
  { q: "What should my abstract contain?", a: "A short description of the problem, your idea, how it works and the impact you expect, in not more than 250 words with 4–5 keywords. Save it as a PDF, Word (.docx) or image file." },
  { q: "Which file formats are accepted?", a: "PDF (.pdf), Word (.docx) and images (JPG, PNG, GIF, WEBP, BMP, TIFF, SVG, HEIC, HEIF, AVIF and ICO). Other formats such as PowerPoint, older .doc files or videos are not accepted. The size limit is shown on the form." },
  { q: "How will I know if I am shortlisted?", a: "We will e-mail the address you give in the form, so please double-check it." },
  { q: "Can I submit again if I made a mistake?", a: "Yes. Submit again with the same registration number and your files are kept together in your folder. The organisers will use the latest one." },
];

