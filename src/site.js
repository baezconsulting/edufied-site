// All site copy lives here. Copy comes from edufied.com, edis.io, the project brief,
// and the Veda content approved for public use. Don't add Veda details beyond what's here
// (module list, modeling approach, data provenance and app screenshots stay private).

export const hero = {
  title: 'Increase student performance and',
  titleAccent: 'empower every educator.',
  body: 'We empower educators with the tools and expertise they need to excel in today’s ever-evolving educational landscape.',
}

export const edis = {
  label: 'Our newest product',
  announcement:
    'Edufied previously offered EDIS through a reseller agreement. As of July 31, 2026, Edufied has acquired EDIS and now owns it, and we’re proud to make it part of our product lineup.',
  announcementShort: 'Formerly offered through a reseller agreement, EDIS is now owned by Edufied as of July 31, 2026.',
  title: 'The ultimate data solution for productive K12 teams',
  body: 'Edis helps K12 teams achieve their mission of helping students succeed by giving them the data insights and the tools to productively take action - all in one place.',
  videoId: 'RQhWavpFGEA', // "Watch our 2-min explainer video" from edis.io
  pillars: ['Data Integration', 'Data Warehousing', 'Analytics Engine', 'Apps Ecosystem', 'Flipped Data'],
  // "Here's how it works" from the edis.io landing page, with its illustrations.
  howItWorks: 'Here’s how it works',
  features: [
    {
      title: 'Data Integration',
      image: '/edis/data_integration.png',
      body: 'Edis automatically integrates and cleans raw data points from systems and files - including for customizations. Which takes the burden of data integration away from already saturated technology departments.',
    },
    {
      title: 'Data Warehousing',
      image: '/edis/data_warehousing.png',
      body: 'Edis organizes the integrated clean data in a longitudinal operational data store (ODS) that’s exclusively dedicated to each customer unleashing powerful historical analysis capabilities while ensuring maximum security and privacy.',
    },
    {
      title: 'Analytics Engine',
      image: '/edis/analytics.png',
      body: 'Edis has a data analytics engine that aggregates data points at any level of the organization, slices information by student sub-groups, performs correlations, and tracks historical progress - allowing teams to visualize data like never before.',
    },
    {
      title: 'Apps Ecosystem',
      image: '/edis/apps.png',
      body: 'Edis also offers an ecosystem of data-driven apps that talk to each other: from interventions, to forms, student profiles, and dashboards teams can productively work together knowing that they’re on the same page while saving time in training and PD.',
    },
    {
      title: 'Flipped Data',
      image: '/edis/flipped_data.png',
      body: 'Edis has an innovative mechanism to deliver data visualization objects to different teams on a regular basis which means that busy users are not required to choose between spending time using data vs spending time teaching and coaching students - with Edis, data goes to the user.',
    },
  ],
  standardsTitle: 'Built with the highest standards in mind',
  closingTitle: 'Produce more with your data',
  closing:
    'Less data work. More productivity. More collaboration. More instructional time. Less training. Teams using Edis love having all the apps to do productive data work - all in one place. Connect with us to see if Edis is the data solution you’ve been looking for.',
  videoPoster: '/edis/hero.png',
  videoCaption: 'Watch our 2-min explainer video',
  standards: [
    {
      title: 'Secure & Private',
      body: 'Independent data warehousing. SSL, a strict privacy policy. Edis goes the extra mile to maximize security and data privacy.',
    },
    {
      title: 'Easy to Use',
      body: 'Apps seamlessly talking to each other. Consistent look and feel. Insights delivered to users. Edis is super easy to use.',
    },
    {
      title: 'Affordable',
      body: 'Tiered-pricing structure. Multiple apps, one bill. Included maintenance and online trainings. Edis works for every budget.',
    },
  ],
}

export const balanced = {
  label: 'Classroom placement',
  title: 'Balanced Classroom Generator',
  short: 'Generate balanced class rosters using the indicators that matter to your school.',
  body: 'Generate balanced class rosters using custom indicators: discipline, test scores, quizzes, 504 plans, IEPs, reading levels, and more.',
  whatTitle: 'What is a balanced classroom?',
  what: 'A balanced classroom gets a fair share of every group of students. Each class has a similar mix of academic levels, and students who need extra support, such as students with IEPs, 504 plans or discipline referrals, are spread evenly instead of landing in one teacher’s room.',
  example: {
    title: 'Example: 3rd grade, 72 students, 3 classrooms',
    note: 'Illustrative example. Numbers are made up.',
    columns: ['Avg. reading score', 'Students with IEPs', 'Students with 504 plans', 'Students with discipline referrals'],
    before: {
      label: 'Before: rosters built by hand',
      rows: [
        { name: 'Room A', values: [412, 6, 1, 7] },
        { name: 'Room B', values: [455, 1, 4, 2] },
        { name: 'Room C', values: [431, 2, 0, 3] },
      ],
    },
    after: {
      label: 'After: Balanced Classroom Generator',
      rows: [
        { name: 'Room A', values: [433, 3, 2, 4] },
        { name: 'Room B', values: [432, 3, 2, 4] },
        { name: 'Room C', values: [433, 3, 1, 4] },
      ],
    },
  },
  poweredTitle: 'A standalone product, powered by EDIS',
  powered:
    'Even though the Balanced Classroom Generator is a standalone product, it’s fueled by the power of the EDIS integration engine. Student data flows in automatically from your existing systems, which eliminates the need for teachers and administrators to manually upload rosters.',
}

export const calpads = {
  label: 'California',
  title: 'CALPADS Rules Validation Tool',
  body: 'Helps California school districts proactively catch data errors daily, before CALPADS submission, to smooth submissions and reduce turnaround time.',
  exampleTitle: 'Example: an exit record that would fail CALPADS',
  exampleNote: 'Illustrative student record. No real student data.',
  example: {
    rule: 'SENR0225',
    ruleText:
      'If Student Exit Category equals E230 and School Completion Status Code equals 250; or if Student Exit Category equals T260; then Student Age must be greater than or equal to 18 on the Exit Date.',
    record: [
      ['Student', 'Student A'],
      ['Student Birth Date', '09/14/2007'],
      ['Student Exit Category', 'E230'],
      ['School Completion Status Code', '250'],
      ['Enrollment Exit Date', '06/05/2025'],
      ['Age on Exit Date', '17'],
    ],
    steps: [
      {
        title: 'The record',
        body: 'Student A’s exit record uses Exit Category E230 and Completion Status 250, but the student is 17 on the exit date.',
      },
      {
        title: 'The rule',
        body: 'CALPADS rule SENR0225 requires students with that exit combination to be at least 18 on the exit date, so this record would fail on submission.',
      },
      {
        title: 'Caught the same day',
        body: 'The tool runs the rules every day and flags the record right away, with the exact student and fields involved, weeks before the submission window.',
      },
      {
        title: 'Fixed before submission',
        body: 'Your team corrects the record in the student information system, and the next daily run confirms it’s resolved.',
      },
    ],
  },
  scope: 'We help clean most of the data in your Student Information System that needs to be reported to the state.',
  previewTitle: 'See your data quality at a glance',
  previewNote: 'Product preview with illustrative data.',
  features: [
    { title: 'Overview', body: 'Total errors, warnings and the change since the last run, in one executive view.' },
    { title: 'Trend analysis', body: 'Errors and warnings over time, by day, week, month or semester, and by rule.' },
    { title: 'Deep dive', body: 'Open any rule to see the exact records behind each error.' },
    { title: 'Time to resolution', body: 'How long errors take to clear, so you can see where to focus.' },
    { title: 'Export', body: 'Share results as CSV or PDF.' },
  ],
}

export const veda = {
  label: 'Enrollment-driven planning',
  tagline: 'Enrollment changes.',
  taglineAccent: 'Your commitment doesn’t.',
  title: 'Where you are. Where you’re headed.',
  titleAccent: 'What you could do.',
  body: 'Veda shows district leaders where enrollment is headed and what they can do about it.',
  stats: [
    { value: '3.6M', text: 'births in the United States in 2024, roughly 700,000 fewer than in 2007' },
    { value: '35', text: 'states projected to have fewer public school students in 2031 than in 2022' },
    { value: '9 of 10', text: 'district dollars is people, so enrollment, staffing, space, and budget move together' },
  ],
  commitments: [
    {
      title: 'Clear-eyed',
      body: 'Where you are, and where you’re headed if nothing changes. The trend, the composition shift underneath it, and what both mean for staffing and space.',
    },
    {
      title: 'Honest',
      body: 'Veda shows its confidence and its work: ranges on every projection, the years it trusts most marked, and the tradeoff behind every option. No false precision.',
    },
    {
      title: 'Yours to steer',
      body: 'Built around the levers leaders control, with the highest-need students kept in view. Veda organizes the decision. The call stays yours.',
    },
  ],
  closing:
    'Veda is not a dashboard that hands you a number. It gives the leaders who know their communities best reliable information and clear tradeoffs, so the decision is defensible even when no option is ideal.',
  sources: 'Sources: CDC/NCHS · NCES · WICHE',
}

export const services = {
  intro:
    'With Edufied’s wide range of services, we help K-12 school districts get the most out of their data and achieve excellence in education, whether or not they use Ed-Fi.',
  items: [
    'State Reporting – Data Validation & Visualization',
    'Custom Reporting',
    'Data Out Strategies',
    'Project-based Engagements',
    'Data Consulting',
    'Sustainability Planning',
    'Training',
    'Ed-Fi Managed Services',
  ],
}

// Bios: excerpts from edufied.com/our-team.
export const founders = [
  {
    name: 'Lyria Zeh',
    role: 'President & CEO',
    photo: '/team/lyria.jpg',
    bio: [
      'Lyria has a decade of experience in education technology driving results in numerous capacities, including product and project management, business and data analysis, and data governance.',
      'She started her career in a charter school district, KIPP Texas, where she led the data team and implemented data governance structures to enable efficient data use for educators to support students in the classroom.',
      'Lyria has a B.S. in Engineering from N.C. State University and an M.B.A from The University of Texas at Austin.',
    ],
  },
  {
    name: 'Geoff McElhanon',
    role: 'Chief Technology Officer',
    photo: '/team/geoff.jpg',
    bio: [
      'Geoff has over 30 years of technology experience, having spent the last 20 years in education starting with the Texas Education Agency as the architect of the PEIMS data collection team.',
      'In 2010, he was handpicked as the original architect of the Texas Student Data System (TSDS) Teacher Dashboards, the project which led to the realization that the Ed-Fi data standard was needed. He also was the lead architect for the development of the Ed-Fi ODS API and the Ed-Fi API Publisher utility.',
    ],
  },
]

// Contact form: posts to /api/contact.js (Node on SmarterASP), which checks reCAPTCHA v3
// and sends through SendGrid. The reCAPTCHA *site* key is public; it comes from the
// RECAPTCHA_SITE_KEY repo variable at build time. Without it the form shows
// "not connected yet".
export const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY || ''
export const contactEndpoint = '/api/contact.js'

export const cta = {
  title: 'Take the first step toward an effortless implementation and a wide range of benefits',
  body: 'Don’t miss the opportunity to transform your organization with the guidance of industry pioneers',
}
