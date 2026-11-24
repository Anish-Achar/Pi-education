/**
 * Pi Education website settings.
 *
 * FIRST DRAFT. Anything set to `null` (or marked TODO) shows on the site as a
 * dashed "placeholder" box until the real value is filled in here.
 */

export type Level = "lc" | "jc";

export type Tutor = {
  name: string | null;
  /** Trinity College course, e.g. "Medicine". */
  course: string | null;
  /** Leaving Cert points, e.g. 625. */
  points: number | null;
  subjects: string[];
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
  /** TODO: the domain once it is bought, e.g. "pieducation.ie" (no https://). */
  domain: "",
  email: "pieducation.ie@gmail.com",

  booking: {
    /** TODO: Cal.com link for the free 30-minute trial, the part after "cal.com/". */
    calLink: "",
    trialMinutes: 30,
    lessonMinutes: 60,
  },

  /** TODO: a form service endpoint (e.g. Formspree). Until then the form opens the visitor's email app. */
  contactFormEndpoint: "",

  /** The founder's Leaving Cert result, shown on the home page. */
  founderPoints: 625,

  /** TODO: prices per 60-minute lesson, in euro. null = placeholder. */
  prices: {
    lc: { oneToOne: null as number | null, group: null as number | null },
    jc: { oneToOne: null as number | null, group: null as number | null },
  },

  /** TODO: real results to show off. null = placeholder. */
  stats: [
    { value: null as string | null, key: "students" },
    { value: null as string | null, key: "h1s" },
    { value: null as string | null, key: "improvement" },
  ],

  /** TODO: real tutor details and photos (put photos in /public/tutors/). */
  tutors: [
    { name: "Zeyu Huang", course: null, points: 625, subjects: ["Maths", "Applied Maths", "Physics"], photo: null, founder: true },
    { name: null, course: null, points: null, subjects: ["Chemistry", "Biology"], photo: null },
    { name: null, course: null, points: null, subjects: ["English"], photo: null },
    { name: null, course: null, points: null, subjects: ["Maths", "Science"], photo: null },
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
