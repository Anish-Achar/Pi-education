/**
 * All English text on the site. content/zh.ts has the same shape in Chinese.
 * DRAFT COPY: written by rezonance for Pi Education to review.
 */

export const en = {
  meta: {
    siteTitle: "Pi Education · Leaving Cert & Junior Cycle grinds online",
    description:
      "Online grinds for Leaving Cert and Junior Cycle, taught by Trinity College students who scored 600+ points. One-to-one or small groups, every class recorded. Book a free 30-minute trial.",
  },
  nav: {
    home: "Home",
    subjects: "Subjects",
    tutors: "Tutors",
    pricing: "Pricing",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    book: "Book a free trial",
    menu: "Menu",
    close: "Close",
    switchTo: "中文",
    switchLabel: "切换到中文",
    skip: "Skip to content",
  },
  common: {
    placeholder: "Placeholder",
    perLesson: "per 60-min lesson",
    points: "points",
    learnMore: "Learn more",
    seeAll: "See all",
    trialCta: "Book a free 30-min trial",
    founder: "Founder",
    tcd: "Trinity College Dublin",
  },
  levels: { lc: "Leaving Cert", jc: "Junior Cycle" },
  subjectNames: {
    Maths: "Maths",
    "Applied Maths": "Applied Maths",
    Physics: "Physics",
    Chemistry: "Chemistry",
    Biology: "Biology",
    English: "English",
    Science: "Science",
  } as Record<string, string>,
  home: {
    eyebrow: "Online grinds · Leaving Cert & Junior Cycle",
    title: "Learn from students who scored 600+.",
    lede: "One-to-one and small-group grinds with Trinity College students who were at the top of their year. Every class is recorded, so nothing is missed before the exam.",
    secondary: "See subjects",
    trust: [
      "Every tutor studies at Trinity College",
      "Every tutor scored 600+ points",
      "Every class recorded for revision",
      "Support for parents in English and 中文",
    ],
    results: {
      label: "Our founder's Leaving Cert",
      hl: "Higher Level",
      maths: "Maths",
      subject: "Subject",
      bonus: "Higher Level Maths bonus",
      total: "Total",
      note: "Six H1 grades plus the Higher Level Maths bonus: the highest score possible.",
    },
    statsTitle: "Results so far",
    statLabels: {
      students: "students taught",
      h1s: "H1 grades achieved",
      improvement: "average grade improvement",
    } as Record<string, string>,
    subjectsTitle: "Subjects we teach",
    subjectsLede: "Higher and Ordinary Level, taught by tutors who got top marks in the same subjects.",
    howTitle: "How it works",
    how: [
      { title: "Book a free trial", text: "A free 30-minute class online. Meet the tutor and see how we teach, with no commitment." },
      { title: "Matched with a tutor", text: "We pair your child with a tutor who scored top marks in that subject." },
      { title: "Weekly 60-minute classes", text: "One-to-one, or a small group of two. Lessons follow our own notes and lesson plans." },
      { title: "Recorded for revision", text: "Every class is recorded, so your child can rewatch it any time before the exam." },
    ],
    tutorsTitle: "Meet the tutors",
    tutorsLede: "Current Trinity College students who know the exam because they sat it recently, and aced it.",
    pricingTitle: "Simple pricing",
    pricingLede: "Pay per lesson. No contracts, and the first trial class is free.",
    reviewsTitle: "What parents say",
    faqTitle: "Common questions",
    masterclass: {
      title: "Free weekly masterclasses",
      text: "Open group sessions on the topics students find hardest, free for everyone, every week.",
    },
  },
  cta: {
    title: "Try a free 30-minute class.",
    text: "Meet a tutor, see how a class works and decide afterwards. No payment and no commitment.",
    or: "or email",
  },
  subjectsPage: {
    eyebrow: "Subjects",
    title: "Subjects and levels",
    lede: "Grinds for the Leaving Cert and the Junior Cycle, online, with tutors who scored top grades in the subject they teach.",
    formatsTitle: "Two ways to learn",
    formats: [
      {
        title: "One-to-one",
        text: "A tutor's full attention for 60 minutes, at your child's pace. Best for catching up or aiming for a H1.",
        points: ["60-minute lessons", "Fully personalised", "Recorded for revision"],
      },
      {
        title: "Small group (1:2)",
        text: "Two students, one tutor. Lower cost per student, still plenty of attention.",
        points: ["60-minute lessons", "Maximum two students", "Recorded for revision"],
      },
    ],
    notesTitle: "Our own notes and lesson plans",
    notesText: "Lessons follow notes and lesson plans written by students who got maximum points, built around what the exam actually asks.",
  },
  tutorsPage: {
    eyebrow: "Tutors",
    title: "Tutors who scored 600+",
    lede: "Every Pi Education tutor is a current Trinity College student with at least 600 Leaving Cert points.",
    course: "Course",
    teaches: "Teaches",
  },
  pricingPage: {
    eyebrow: "Pricing",
    title: "Clear prices, per lesson",
    lede: "Pay per 60-minute lesson. No contracts or sign-up fees. The first 30-minute trial class is free.",
    oneToOne: "One-to-one",
    group: "Small group (1:2)",
    included: "Every lesson includes",
    includes: ["60 minutes with a 600+ point tutor", "Our own notes and lesson plans", "A recording to rewatch", "Free weekly masterclasses"],
    perStudent: "per student",
  },
  aboutPage: {
    eyebrow: "About",
    title: "Tutoring by students who've just done it",
    lede: "Pi Education was founded by Trinity College students who did well in the Leaving Cert and wanted to pass on exactly how.",
    storyTitle: "Our story",
    story: [
      "Pi Education started with one simple idea: the best people to prepare students for the Leaving Cert are the ones who aced it most recently.",
      "Our founder scored 625 points, the maximum possible. Every tutor since has been a Trinity College student with 600 points or more.",
    ],
    valuesTitle: "What we care about",
    values: [
      { title: "High standards", text: "Tutors are selected on their own results and how well they explain." },
      { title: "Support, not pressure", text: "Patient, encouraging lessons that build confidence as well as marks." },
      { title: "Clear communication", text: "Regular updates for parents, in English or Chinese." },
    ],
  },
  reviewsPage: { eyebrow: "Reviews", title: "What parents and students say" },
  faqPage: {
    eyebrow: "FAQ",
    title: "Questions and answers",
    items: [
      { q: "How does the free trial work?", a: "Book a 30-minute online class at a time that suits you. Your child meets a tutor and tries a real lesson. There's no payment and no obligation to continue." },
      { q: "How do online classes work?", a: "Classes run on video call for 60 minutes. Your child only needs a laptop or tablet with a camera and a good internet connection." },
      { q: "Are the classes recorded?", a: "Yes. Every class is recorded so your child can rewatch it when revising." },
      { q: "What's the difference between one-to-one and group classes?", a: "One-to-one classes are fully personalised. Small-group classes have at most two students, so they cost less per student and still give plenty of attention." },
      { q: "Who are the tutors?", a: "Every tutor is a current Trinity College student who scored at least 600 Leaving Cert points, and teaches subjects they scored top grades in." },
      { q: "Do you offer support in Chinese?", a: "Yes. We can talk to parents in English or Chinese, before and during lessons." },
      { q: "How do I pay?", a: "Lessons are invoiced monthly. Placeholder: confirm payment method." },
      { q: "What are the free masterclasses?", a: "Weekly open group sessions on the topics students find hardest. They're free for everyone." },
    ],
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Get in touch",
    lede: "Questions about subjects, tutors or prices? Send us a message and we'll reply as soon as we can.",
    form: {
      name: "Parent's name",
      email: "Email",
      year: "Student's year",
      yearOptions: ["2nd year", "3rd year (Junior Cycle)", "5th year", "6th year (Leaving Cert)", "Other"],
      subject: "Subject(s)",
      message: "Message",
      send: "Send message",
      sending: "Sending",
      sent: "Thanks, we've received your message and will reply soon.",
      mail: "Your email app should have opened with your message. Press send to reach us.",
      error: "That didn't go through. Please email us instead.",
    },
    emailLabel: "Email",
    languages: "We reply in English or Chinese.",
  },
  bookPage: {
    eyebrow: "Free trial",
    title: "Book a free 30-minute trial",
    lede: "Pick a time that suits you. Your child meets a tutor and tries a real class, free and with no commitment.",
    coverTitle: "In the trial",
    cover: ["Meet your tutor", "Try a real lesson in your chosen subject", "Talk about goals and the exam", "Ask any questions, in English or Chinese"],
    soonTitle: "Online booking is coming soon",
    soonText: "For now, email us with your child's year, subject and a few times that suit you, and we'll confirm a trial class.",
    soonButton: "Email to book a trial",
  },
  privacyPage: {
    eyebrow: "Privacy",
    title: "Privacy policy",
    lede: "How Pi Education handles your information and your child's.",
    draft: "Draft for review. This must be checked by someone qualified before the site goes live.",
    sections: [
      { h: "Who we are", p: "Pi Education provides online tutoring for Leaving Cert and Junior Cycle students in Ireland. Contact: pieducation.ie@gmail.com." },
      { h: "Children's information", p: "Our students are under 18. Bookings are made by a parent or guardian, who gives consent for their child's information to be used to provide lessons." },
      { h: "What we collect", p: "Parent's name and email, the student's year and subjects, and anything you tell us in messages or bookings. We use it only to arrange and deliver lessons and to send invoices." },
      { h: "Class recordings", p: "Every class is recorded so students can revise. Placeholder: who stores the recordings, where, for how long, and who can see them." },
      { h: "Who we share it with", p: "Only the services we use to run lessons: video calls, booking, email and invoicing. We never sell your information." },
      { h: "Your rights", p: "You can ask to see, correct or delete your information at any time by emailing us. You can also complain to the Data Protection Commission at dataprotection.ie." },
    ],
  },
  footer: {
    tagline: "Online grinds from Trinity College students who scored 600+.",
    pages: "Pages",
    contact: "Contact",
    privacy: "Privacy",
    rights: "All rights reserved.",
    madeBy: "Website by rezonance",
  },
  notFound: { title: "Page not found", text: "This page doesn't exist. Head back to the home page.", back: "Home page" },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

export type Dict = Widen<typeof en>;
