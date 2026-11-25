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

  /**
   * TODO: a form service endpoint (e.g. a Formspree URL) for the free-trial and contact forms.
   * Until it is set, sending a form opens the visitor's email app with everything filled in.
   */
  formEndpoint: "",

  /** The founder's Leaving Cert result, shown on the home page. */
  founderPoints: 625,

  /** Prices are deliberately not shown on the site (client's request). */

  /** Turn on once real reviews are added below. */
  showReviews: false,

  /** TODO: real tutor details, the subjects each teaches, and photos (put photos in /public/tutors/). */
  tutors: [
    { name: "Zeyu Huang", course: null, points: 625, subjects: [], photo: null, founder: true },
    { name: null, course: null, points: null, subjects: [], photo: null },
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
