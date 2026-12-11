/**
 * Pi Education website settings.
 *
 * DRAFT 2. Anything set to `null` (or marked TODO) shows on the site as a
 * dashed "placeholder" box until the real value is filled in here.
 */

export type Tutor = {
  name: string | null;
  /** Trinity College course, e.g. "Medicine". */
  course: string | null;
  /** Leaving Cert points, e.g. 625. */
  points: number | null;
  subjects: string[];
  /** Leaving Cert grades to show, e.g. [["H1", "Maths"], ["H2", "Computer Science"]]. */
  grades?: [string, string][];
  photo: string | null;
  founder?: boolean;
};

export type Review = {
  quote: string | null;
  name: string | null;
  /** e.g. "Parent of a 6th-year student" */
  who: string | null;
};

export const site = {
  name: "Pi Education",
  domain: "pieducation.ie",
  email: "pieducation.ie@gmail.com",

  /** The "Site by rezonance" footer credit links here. Change to rezonance's final domain when it has one. */
  creditUrl: "https://rezonance.netlify.app/",

  /**
   * Where the free-trial and contact forms go.
   * "netlify": collected by Netlify Forms (see the Forms tab in Netlify; turn on email
   * notifications there). If sending ever fails, the visitor's email app opens instead.
   * "email": always open the visitor's email app with the details filled in.
   */
  forms: "netlify" as "netlify" | "email",

  /** The founder's Leaving Cert result, shown on the home page. */
  founderPoints: 625,
  /**
   * TODO: the founder's five other H1 subjects (Higher Level Maths is already shown),
   * e.g. ["Physics", "Chemistry", "Applied Maths", "Biology", "English"].
   * Until all five are filled in, the card shows "Five other subjects".
   */
  founderOtherSubjects: [] as string[],

  /**
   * TODO (from Kobe): the business details Irish law expects a business website to show.
   * Shown in the footer once filled in. Leave `registration` null if the business isn't registered.
   */
  business: {
    /** Who runs Pi Education, e.g. "Zeyu Huang, trading as Pi Education" or "Pi Education Ltd". */
    legalName: null as string | null,
    /** A postal address, e.g. "12 Main Street, Dublin 4, D04 XXXX". */
    address: null as string | null,
    /** e.g. "Registered business name no. 123456" or "Company no. 123456". */
    registration: null as string | null,
  },

  /** Turn on once Kobe has confirmed the terms in content/en.ts and content/zh.ts (termsPage). */
  showTerms: false,

  /** Prices are deliberately not shown on the site (client's request). */

  /** Turn on once real reviews are added below. */
  showReviews: false,

  /** TODO: real tutor details, the subjects each teaches, and photos (put photos in /public/tutors/). */
  tutors: [
    { name: "Zeyu “Kobe” Huang", course: null, points: 625, subjects: [], photo: "/tutors/zeyu-huang.jpg", founder: true },
    {
      name: "Tanmai Hanumanthu",
      course: null,
      points: 613,
      subjects: [],
      grades: [["H1", "Maths"], ["H1", "Applied Maths"], ["H1", "Physics"], ["H1", "Chemistry"], ["H1", "Biology"], ["H2", "Computer Science"]],
      photo: "/tutors/tanmai-hanumanthu.jpg",
    },
    { name: null, course: null, points: null, subjects: [], photo: null },
    { name: null, course: null, points: null, subjects: [], photo: null },
  ] as Tutor[],

  /** TODO: real reviews from parents and students. */
  reviews: [
    { quote: null, name: null, who: null },
    { quote: null, name: null, who: null },
    { quote: null, name: null, who: null },
  ] as Review[],
};

export const siteUrl: string = site.domain
  ? `https://${site.domain}`
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

/** Tutors to show: on the live site, only those with a name filled in. */
export function visibleTutors(draft: boolean): Tutor[] {
  return draft ? site.tutors : site.tutors.filter((t) => t.name);
}
