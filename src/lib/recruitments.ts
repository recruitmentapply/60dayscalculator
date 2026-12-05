// ============================================
// Recruitment last dates shown on the homepage.
//
// Rules (see "How we check dates" on the homepage):
// 1. A date enters this file only from the recruiting organisation's own notice,
//    corrigendum, careers page or the official application form it links to.
// 2. Every row keeps its proof: notice link, where it was checked, and when.
// 3. Status (open, closes today, closed...) is worked out from the dates in the
//    visitor's browser, never typed by hand.
// 4. An extension is added only with the corrigendum link (extendedFrom + changes).
// 5. Update `SITE_CHECKED_AT` only after actually re-checking the sources.
// ============================================

export type OrgType = 'Bank' | 'Central government' | 'PSU' | 'Railways' | 'Defence' | 'State government';
export type Qualification = '10th' | '12th' | 'Graduate' | 'Postgraduate' | 'Engineering' | 'Professional';

export interface Recruitment {
  id: string;
  organisation: string;
  orgShort: string;
  orgType: OrgType;
  post: string;
  advtNo: string;
  noticeDate?: string;
  vacancies?: number;
  qualifications: Qualification[];
  /** 'All India' or a state name. */
  location: string;
  /** First day of online registration (YYYY-MM-DD, IST). */
  start: string;
  /** Last date to apply (YYYY-MM-DD, IST). */
  end: string;
  /** Closing time as printed in the notice (HH:mm, 24h), or null when the notice gives none. */
  endTime: string | null;
  /** Last date for fee payment, when the notice gives one separately. */
  feeEnd?: string;
  /** Last date to edit submitted application details, as printed on the official form page. */
  editEnd?: string;
  /** Last date to print the application, as printed on the official form page. */
  printEnd?: string;
  /** Next official step after the last date, only if the notice states it. */
  nextStep?: string;
  /** Set only when an official corrigendum moved the last date. */
  extendedFrom?: string;
  noticeUrl: string;
  applyUrl?: string;
  /** This site's own last-date page for the recruitment, if one exists. */
  pageUrl?: string;
  /** Post name in Hindi, when aspirants commonly search for it that way. */
  hindiName?: string;
  /** The official page where the row was checked. */
  sourcePage: string;
  checkedOn: string;
  /** Plain-language notes taken from the notice, including what it does NOT say. */
  notes: string[];
  changes: { date: string; text: string }[];
}

/** Notices found on an official site whose dates we could not yet confirm from the notice itself. */
export interface PendingCheck {
  id: string;
  organisation: string;
  title: string;
  officialPage: string;
  foundOn: string;
  note: string;
}

/** When the sources behind this page were last checked (IST). */
export const SITE_CHECKED_AT = '2026-12-03T08:15';

export const RECRUITMENTS: Recruitment[] = [
  {
    id: 'sbi-rajbhasha-adhikari-2026',
    organisation: 'State Bank of India',
    orgShort: 'SBI',
    orgType: 'Bank',
    post: 'Rajbhasha Adhikari (Specialist Cadre Officer, JMGS-I)',
    advtNo: 'CRPD/SCO/2026-27/32',
    noticeDate: '2026-11-30',
    vacancies: 21,
    qualifications: ['Postgraduate'],
    location: 'All India',
    start: '2026-11-30',
    end: '2026-12-20',
    endTime: null,
    feeEnd: '2026-12-20',
    editEnd: '2026-12-20',
    printEnd: '2027-01-04',
    nextStep: 'Online written test, tentatively January 2027 (as per the notice).',
    noticeUrl:
      'https://sbi.bank.in/documents/77530/57941334/30112026_Detail_+ADV_CRPD_SCO_2026_27_32.pdf/d805baf5-13d7-3374-429c-f72596f259b1?t=1796019459598',
    applyUrl: 'https://ibpsreg.ibps.in/sbirajmoct26/',
    pageUrl: '/sbi-rajbhasha-adhikari-last-date-2026/',
    hindiName: 'राजभाषा अधिकारी',
    sourcePage: 'https://sbi.bank.in/web/careers/current-openings',
    checkedOn: '2026-12-03',
    notes: [
      'Registration, fee payment and editing of application details all close on the same day.',
      'The official application page lists 4 Jan 2027 as the last date for printing your application.',
      'Neither the notice nor the application page gives a closing time.',
    ],
    changes: [
      { date: '2026-12-02', text: 'Added from the official advertisement.' },
      { date: '2026-12-02', text: 'Re-checked the SBI careers page at 5:30 PM IST: no corrigendum or extension listed.' },
      {
        date: '2026-12-02',
        text: 'Correction, 6 PM IST: added the print deadline (4 Jan 2027) and editing closure (20 Dec 2026) from the official application page. Earlier this page said no print deadline was given.',
      },
      {
        date: '2026-12-03',
        text: 'Re-checked the SBI careers page and the official application page at 8:15 AM IST: dates unchanged, no corrigendum. Added the eligibility summary from the advertisement.',
      },
      {
        date: '2026-12-03',
        text: 'Re-checked again at 10:40 AM IST: dates unchanged, no corrigendum. Read the How to Apply, FAQ and Points to be Noted documents on the application page.',
      },
    ],
  },
  {
    id: 'exim-bank-mt-manager-2026',
    organisation: 'Export-Import Bank of India',
    orgShort: 'Exim Bank',
    orgType: 'Bank',
    post: 'Management Trainees (90) and Managers (30)',
    advtNo: 'HRM/MT/M/2026-27/05',
    vacancies: 120,
    qualifications: ['Graduate', 'Postgraduate', 'Professional'],
    location: 'All India',
    start: '2026-11-27',
    end: '2026-12-11',
    endTime: null,
    feeEnd: '2026-12-11',
    editEnd: '2026-12-11',
    printEnd: '2026-12-26',
    nextStep: 'Written examination, tentatively December 2026 (as per the notice).',
    noticeUrl:
      'https://www.eximbankindia.in/sites/default/files/2026-11/MT%20%20M%20Recruitment%20Advertisement%2012-11-2026.pdf',
    applyUrl: 'https://ibpsreg.ibps.in/iebmtmnov26/',
    pageUrl: '/exim-bank-mt-manager-last-date-2026/',
    sourcePage: 'https://www.eximbankindia.in/careers',
    checkedOn: '2026-12-03',
    notes: [
      'Last day for applying and paying the exam fee is the same day.',
      'The official application page lists 26 Dec 2026 as the last date for printing your application.',
      'An addendum dated 20 Nov 2026 changes the Management Trainee (Banking Operations) posts. Read it with the advertisement.',
    ],
    changes: [
      { date: '2026-12-02', text: 'Added from the official advertisement and application page.' },
      {
        date: '2026-12-03',
        text: 'Morning check, 8:15 AM IST, of the Exim careers list and the IBPS form: no date moved. The 20 Nov 2026 addendum is still the only notice for this drive and leaves every date as printed.',
      },
      {
        date: '2026-12-03',
        text: 'Re-checked both pages again at 9:40 PM IST: the IBPS table still shows 11/12/2026 for registration and editing and 26/12/2026 for printing; no new notice under this advertisement on the careers page.',
      },
    ],
  },
  {
    id: 'uco-bank-cro-2026',
    organisation: 'UCO Bank',
    orgShort: 'UCO Bank',
    orgType: 'Bank',
    post: 'Chief Risk Officer (CRO), fixed term',
    advtNo: 'HO/HRM/RECR/2026-27/COM-03',
    noticeDate: '2026-12-03',
    vacancies: 1,
    qualifications: ['Graduate', 'Professional'],
    location: 'All India',
    start: '2026-12-03',
    end: '2026-12-24',
    endTime: '23:59',
    feeEnd: '2026-12-24',
    nextStep: 'Shortlisting by a screening committee, then a personal interview and/or other method; dates not announced.',
    noticeUrl:
      'https://www.uco.bank.in/documents/20120/1431577/Advertisement+Chief+Risk+Officer+%28CRO%29+dated+03.12.2026.pdf/f7dfd1d5-3746-5d5b-7462-e11b37d18047?t=1796225452827',
    applyUrl: 'https://onlineappl.ucoonline.bank.in/CRO_RCER/',
    pageUrl: '/uco-bank-cro-recruitment-last-date-2026/',
    sourcePage: 'https://www.uco.bank.in/job-opportunities',
    checkedOn: '2026-12-05',
    notes: [
      'Online registration and fee payment run 03-12-2026 to 24-12-2026; the application form gives 11:59 PM as the closing time.',
      'Eligibility, including age 40 to 57, is counted on 01-12-2026.',
      'No change is possible after the online form is submitted.',
    ],
    changes: [
      {
        date: '2026-12-04',
        text: 'Added from the advertisement dated 03-12-2026 and the UCO Bank careers list. At 2:45 PM IST the careers row’s “Click Here to Apply Online” link (onlineappl.ucoonline.bank.in/CRO_RCER/) returned “HTTP Status 404 – Not Found”, while other UCO forms on the same server loaded. Still the same at 2:50 PM IST.',
      },
      {
        date: '2026-12-04',
        text: 'At 6:00 PM IST the same link opened the live CRO application form. It shows “Last date to submit & pay 24-12-2026, 11:59 PM” and labels the recruitment HO/HRM/RECR/2026-27/COM-02, though the advertisement and careers row say COM-03.',
      },
      {
        date: '2026-12-05',
        text: 'Careers page re-checked at 7:57 AM IST: same COM-03 row, no corrigendum or extension. The row for the November 2023 CRO drive carries a notice that it was cancelled. The form was last opened on 4 Dec at 6:00 PM.',
      },
    ],
  },
  {
    id: 'rbi-grade-a-general-2026',
    organisation: 'Reserve Bank of India',
    orgShort: 'RBI',
    orgType: 'Bank',
    post: 'Officers in Grade ‘A’ (DR) (General), CSG Cadre, PY 2026',
    advtNo: 'RBISB/DA/03/2026-27',
    noticeDate: '2026-12-04',
    vacancies: 40,
    qualifications: ['Graduate', 'Postgraduate'],
    location: 'All India',
    start: '2026-12-04',
    end: '2026-12-24',
    endTime: '18:00',
    feeEnd: '2026-12-24',
    editEnd: '2026-12-24',
    printEnd: '2027-01-10',
    nextStep: 'Online/CBT examination on 18 Jan 2027 (Monday), as per the notice; a paid two-day edit window comes first, dates to be notified.',
    noticeUrl: 'https://rbidocs.rbi.org.in/rdocs/Content/PDFs/DARODR04122026A37D848FD2444868BB31132061902C99.PDF',
    applyUrl: 'https://ibpsreg.ibps.in/rbiocsgaug26/',
    pageUrl: '/rbi-grade-a-recruitment-last-date-2026/',
    sourcePage: 'https://opportunities.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5241',
    checkedOn: '2026-12-04',
    notes: [
      'Registration and fee payment close at 6:00 PM IST on 24 Dec 2026, not at midnight.',
      'Reserved-category certificates must be held, in the prescribed format, by the same closing date.',
      'A two-day paid edit window follows the closing date; its dates will be notified.',
    ],
    changes: [
      {
        date: '2026-12-04',
        text: 'Added from the RBI notice dated Dec 04, 2026 (Advt. No. RBISB/DA/03/2026-27), Appendix I and II, and the IBPS-hosted form, which lists printing until 10/01/2027.',
      },
    ],
  },
  {
    id: 'sbi-sco-data-scientist-2026',
    organisation: 'State Bank of India',
    orgShort: 'SBI',
    orgType: 'Bank',
    post: 'Data Scientist posts (Chief Manager, Manager, Deputy Manager)',
    advtNo: 'CRPD/SCO/2026-27/31',
    vacancies: 20,
    qualifications: ['Engineering', 'Postgraduate'],
    location: 'All India',
    start: '2026-11-20',
    end: '2026-12-10',
    endTime: null,
    feeEnd: '2026-12-10',
    noticeUrl:
      'https://sbi.bank.in/documents/77530/57941334/20112026_Final_ADV_CRPD_SCO_2026-27_31.pdf/30ed8874-9669-c1eb-17bd-e8e4dfe534bb?t=1795161793708',
    applyUrl: 'https://ibpsreg.ibps.in/sbifteoct26/',
    sourcePage: 'https://sbi.bank.in/web/careers/current-openings',
    checkedOn: '2026-12-03',
    notes: [
      'Registration and fee payment close together.',
      'On the SBI careers page this card has the same title as the Rajbhasha Adhikari card. Match the advertisement number.',
    ],
    changes: [{ date: '2026-12-03', text: 'Added from the official advertisement and the SBI careers page.' }],
  },
  {
    id: 'psb-so-lateral-2026',
    organisation: 'Punjab & Sind Bank',
    orgShort: 'Punjab & Sind Bank',
    orgType: 'Bank',
    post: 'Specialist Officers (lateral) in MMGS II, MMGS III and SMGS IV',
    advtNo: 'Advertisement dated 30.11.2026',
    noticeDate: '2026-11-30',
    vacancies: 171,
    qualifications: ['Graduate', 'Postgraduate', 'Engineering', 'Professional'],
    location: 'All India',
    start: '2026-12-01',
    end: '2026-12-15',
    endTime: null,
    feeEnd: '2026-12-15',
    editEnd: '2026-12-15',
    printEnd: '2026-12-30',
    nextStep: 'Online written test (date not announced), shortlisting, then interview at New Delhi.',
    noticeUrl: 'https://punjabandsind.bank.in/system/uploads/recruitment/7932_2026113023010497554.pdf',
    applyUrl: 'https://ibpsreg.ibps.in/psbltoct26/',
    pageUrl: '/punjab-sind-bank-so-recruitment-last-date-2026/',
    sourcePage: 'https://punjabandsind.bank.in/content/recruitment',
    checkedOn: '2026-12-04',
    notes: [
      'Online application, edits and fee payment all close on 15.12.2026; no closing hour is printed.',
      'Age is counted on 01.12.2026, but qualification and experience on 15.12.2026.',
      'Each post needs its own application and fee.',
    ],
    changes: [
      {
        date: '2026-12-04',
        text: 'Added from the advertisement dated 30.11.2026 (46 pages) and the IBPS-hosted form, which lists printing until 30/12/2026. No corrigendum on the recruitment page at 3:30 PM IST.',
      },
    ],
  },
  {
    id: 'nsc-trainee-2026',
    organisation: 'National Seeds Corporation Limited',
    orgShort: 'NSC',
    orgType: 'PSU',
    post: 'Trainee (Agriculture, QC, Marketing, Accounts), Diploma Trainee and other posts: 177 in all',
    advtNo: 'RECTT/2/NSC/2026',
    noticeDate: '2026-12-04',
    vacancies: 177,
    qualifications: ['Graduate', 'Postgraduate', 'Engineering'],
    location: 'All India',
    start: '2026-12-09',
    end: '2027-01-08',
    endTime: null,
    feeEnd: '2027-01-08',
    nextStep: 'Computer Based Test, tentatively on 21 Feb 2027; Trainees then go to document verification on CBT merit.',
    noticeUrl: 'https://www.indiaseeds.com/career/2026Rec/RecAdv2026.pdf',
    pageUrl: '/national-seeds-corporation-trainee-last-date-2026/',
    sourcePage: 'https://www.indiaseeds.com/current-vacancy',
    checkedOn: '2026-12-05',
    notes: [
      'Online application and fee payment run 09.12.2026 to 08.01.2027; no closing hour is printed.',
      'Age and qualifications are counted on the last date, 08.01.2027.',
      'As of 5 Dec 2026 the online application link was not yet on the site.',
    ],
    changes: [
      {
        date: '2026-12-05',
        text: 'Added from the 29-page advertisement (uploaded 04.12.2026) and the NSC current-vacancy page, read at 1:40 PM IST. The page says the online application link “will be Provided soon”.',
      },
    ],
  },
  {
    id: 'upsc-advt-13-2026',
    organisation: 'Union Public Service Commission',
    orgShort: 'UPSC',
    orgType: 'Central government',
    post: 'Dental Surgeon, Ayurveda & Homeopathic Physician, Scientist B',
    advtNo: '13/2026',
    vacancies: 13,
    qualifications: ['Professional', 'Postgraduate'],
    location: 'All India',
    start: '2026-11-14',
    end: '2026-12-04',
    endTime: '18:00',
    noticeUrl: 'https://www.upsc.gov.in/uploads/2026/11/AdvtNo-13-2026-Engl-131126_0.pdf',
    applyUrl: 'https://upsconline.nic.in/',
    sourcePage: 'https://www.upsc.gov.in/advertisements/',
    checkedOn: '2026-12-03',
    notes: [
      'The advertisement gives a closing time: 6 PM (1800 hrs) on the last date, not midnight.',
      'Eligibility is decided as on the closing date.',
      'Posts: 5 Dental Surgeon (Health Ministry), 2 Ayurveda Physician and 1 Homeopathic Physician (NDMC), 5 Scientist B (Botanical Survey of India).',
    ],
    changes: [
      { date: '2026-12-02', text: 'Found on the UPSC advertisements page; dates not shown until the PDF was read.' },
      { date: '2026-12-03', text: 'Dates added from the advertisement PDF.' },
    ],
  },
  {
    id: 'union-bank-cro-2026',
    organisation: 'Union Bank of India',
    orgShort: 'Union Bank',
    orgType: 'Bank',
    post: 'Chief Risk Officer (CRO), contractual',
    advtNo: 'Notification dated 30.11.2026',
    noticeDate: '2026-11-30',
    vacancies: 1,
    qualifications: ['Graduate', 'Professional'],
    location: 'Mumbai',
    start: '2026-12-01',
    end: '2026-12-21',
    endTime: '23:59',
    feeEnd: '2026-12-21',
    nextStep: 'Shortlisting and/or assessment and/or personal interview; dates not announced.',
    noticeUrl: 'https://www.unionbankofindia.bank.in/pdf/CRO-Notification-nov-26.pdf',
    applyUrl: 'https://ekam.unionbankofindia.bank.in/career/',
    pageUrl: '/union-bank-of-india-cro-recruitment-last-date-2026/',
    sourcePage: 'https://www.unionbankofindia.bank.in/en/common/recruitment',
    checkedOn: '2026-12-04',
    notes: [
      'Applications and fee payment close at 23:59:59 hrs on 21.12.2026.',
      'Age, qualification, certification and experience are all counted as of 01.12.2026.',
      'No change is permitted after the application fee is paid.',
    ],
    changes: [
      {
        date: '2026-12-04',
        text: 'Added from the notification dated 30.11.2026 and the Union Bank recruitment page. At 3:40 PM IST the ekam career portal listed the post with “Last date to apply 21/12/2026”; its opportunity card read “16 days to apply”.',
      },
      {
        date: '2026-12-04',
        text: 'Re-checked at 6:25 PM IST: the job page still shows “Last date to apply 21/12/2026”, and the recruitment page has no corrigendum.',
      },
    ],
  },
  {
    id: 'ippb-cyber-security-expert-2026',
    organisation: 'India Post Payments Bank',
    orgShort: 'IPPB',
    orgType: 'Bank',
    post: 'Cyber Security Expert, on contract (3 years, extendable by 2)',
    advtNo: 'IPPB/CO/HR/RECT/2026-27/02',
    noticeDate: '2026-12-01',
    vacancies: 7,
    qualifications: ['Graduate', 'Postgraduate', 'Engineering'],
    location: 'New Delhi',
    start: '2026-12-05',
    end: '2026-12-25',
    endTime: '23:59',
    feeEnd: '2026-12-25',
    editEnd: '2026-12-25',
    printEnd: '2027-01-09',
    nextStep: 'Screening of applications, then an online or offline interview for 100 marks and a CTC negotiation meeting; no dates announced.',
    noticeUrl: 'https://ippbonline.bank.in/documents/20133/133019/1796453898725.pdf',
    applyUrl: 'https://ibpsreg.ibps.in/ippbcsenov26/',
    pageUrl: '/ippb-cyber-security-expert-recruitment-last-date-2026/',
    sourcePage: 'https://ippbonline.bank.in/web/ippb/current-openings',
    checkedOn: '2026-12-05',
    notes: [
      'Online registration and fee payment close at 11:59 PM on 25.12.2026, Christmas Day.',
      'Age, qualification and experience are counted as on 01.10.2026.',
      'The IBPS form allows printing the application until 09.01.2027.',
    ],
    changes: [
      {
        date: '2026-12-05',
        text: 'Added from the 20-page advertisement dated 01.12.2026, the IPPB current-openings page and the IBPS form page, read at 3:49 PM IST. The form was open and its dates match the advertisement.',
      },
    ],
  },
  {
    id: 'upsc-advt-14-2026',
    organisation: 'Union Public Service Commission',
    orgShort: 'UPSC',
    orgType: 'Central government',
    post: 'Specialist Grade-III (Microbiology) and Grade-II (Radio-diagnosis)',
    advtNo: '14/2026',
    vacancies: 8,
    qualifications: ['Professional', 'Postgraduate'],
    location: 'All India',
    start: '2026-11-28',
    end: '2026-12-18',
    endTime: '18:00',
    noticeUrl: 'https://www.upsc.gov.in/uploads/2026/11/AdvtNo-14-2026-Engl-271126.pdf',
    applyUrl: 'https://upsconline.nic.in/',
    sourcePage: 'https://www.upsc.gov.in/advertisements/',
    checkedOn: '2026-12-03',
    notes: [
      'The advertisement gives a closing time: 6 PM (1800 hrs) on the last date, not midnight.',
      'Eligibility is decided as on the closing date.',
      'Posts: 6 Specialist Grade-III (Microbiology or Bacteriology, Health Ministry), 2 Specialist Grade-II Radio-diagnosis (NDMC).',
    ],
    changes: [
      { date: '2026-12-02', text: 'Found on the UPSC advertisements page; dates not shown until the PDF was read.' },
      { date: '2026-12-03', text: 'Dates added from the advertisement PDF.' },
    ],
  },
  {
    id: 'nlc-nurse-paramedics-2026',
    organisation: 'NLC India Limited',
    orgShort: 'NLC',
    orgType: 'PSU',
    post: 'Nurse, Nursing Assistants, Maternity Assistant and five paramedical posts on Fixed Term Employment: 56 in all',
    advtNo: '09/2026',
    noticeDate: '2026-12-04',
    vacancies: 56,
    qualifications: ['10th', '12th', 'Graduate', 'Professional'],
    location: 'Tamil Nadu',
    start: '2026-12-05',
    end: '2027-01-04',
    endTime: '17:00',
    feeEnd: '2027-01-04',
    nextStep: 'Computer Based Test at a date and venue to be announced on the NLC careers page; final submission for those already registered and paid closes 6 Jan 2027, 5 PM.',
    noticeUrl: 'https://www.nlcindia.in/nlcilapi/cmp/static/downloadfile/99406',
    applyUrl: 'https://web.nlcindia.in/rec092026/index.php',
    pageUrl: '/nlc-nurse-paramedics-recruitment-last-date-2026/',
    sourcePage: 'https://www.nlcindia.in/website/en/careers/jobs/currentopenings.html',
    checkedOn: '2026-12-05',
    notes: [
      'Online registration closes at 17:00 hrs on 04.01.2027; fee payment closes at 23:45 hrs the same day.',
      'Candidates who registered and paid in time may submit the application until 17:00 hrs on 06.01.2027.',
      'Age, qualification and registration are counted as on 01.12.2026, not on the last date.',
    ],
    changes: [
      {
        date: '2026-12-05',
        text: 'Added from the 17-page detailed advertisement (04-12-2026), the corrigendum to the press advertisement (03-12-2026) and the application portal, read at 3:04 PM IST. The portal was open, and its Important Dates table matches clause 19 of the advertisement.',
      },
    ],
  },
  {
    id: 'sbi-sco-security-2026',
    organisation: 'State Bank of India',
    orgShort: 'SBI',
    orgType: 'Bank',
    post: 'Manager (Security) / Deputy Manager (Security)',
    advtNo: 'CRPD/SCO/2026-27/28',
    vacancies: 60,
    qualifications: ['Graduate'],
    location: 'All India',
    start: '2026-11-04',
    end: '2026-12-02',
    endTime: null,
    extendedFrom: '2026-11-25',
    noticeUrl:
      'https://sbi.bank.in/documents/77530/57941334/03112026_1_ADV_Security+Officer.pdf/69e017fe-5e1c-6312-c285-8855f9882102?t=1793713497818',
    sourcePage: 'https://sbi.bank.in/web/careers/current-openings',
    checkedOn: '2026-12-03',
    notes: ['The advertisement gave 25 Nov 2026; the SBI careers page shows registration extended till 02.12.2026.'],
    changes: [
      {
        date: '2026-12-03',
        text: 'Added after closing, for the record: the SBI careers page shows “Online Registration Extended till 02.12.2026”.',
      },
    ],
  },
  {
    id: 'sbi-sco-fire-engineer-2026',
    organisation: 'State Bank of India',
    orgShort: 'SBI',
    orgType: 'Bank',
    post: 'Assistant Manager – Engineer (Fire)',
    advtNo: 'CRPD/SCO/2026-27/29',
    vacancies: 17,
    qualifications: ['Engineering'],
    location: 'All India',
    start: '2026-11-04',
    end: '2026-12-02',
    endTime: null,
    extendedFrom: '2026-11-25',
    noticeUrl:
      'https://sbi.bank.in/documents/77530/57941334/04112026_FINAL+DRAFT+ADVERTISEMENT+CRPD-SCO_29_ENGINEER.pdf/4d1be5a0-727d-61b5-1ea4-85570f437345?t=1793788834905',
    sourcePage: 'https://sbi.bank.in/web/careers/current-openings',
    checkedOn: '2026-12-03',
    notes: ['The advertisement gave 25 Nov 2026; the SBI careers page shows registration extended till 02.12.2026.'],
    changes: [
      {
        date: '2026-12-03',
        text: 'Added after closing, for the record: the SBI careers page shows “Online Registration Extended till 02.12.2026”.',
      },
    ],
  },
];

export const PENDING_CHECKS: PendingCheck[] = [];

// ---------------------------------------------
// Date helpers (IST)
// ---------------------------------------------

const IST_OFFSET_MS = 330 * 60_000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Today's date in IST as YYYY-MM-DD. */
export function istToday(nowMs: number): string {
  return new Date(nowMs + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  const a = Date.UTC(+from.slice(0, 4), +from.slice(5, 7) - 1, +from.slice(8, 10));
  const b = Date.UTC(+to.slice(0, 4), +to.slice(5, 7) - 1, +to.slice(8, 10));
  return Math.round((b - a) / 86_400_000);
}

/** Epoch ms of the deadline: the printed closing time, or 11:59 PM IST when the notice gives none. */
export function deadlineMs(r: Recruitment): number {
  const [h, m] = (r.endTime ?? '23:59').split(':').map(Number);
  return Date.UTC(+r.end.slice(0, 4), +r.end.slice(5, 7) - 1, +r.end.slice(8, 10), h, m) - IST_OFFSET_MS;
}

export type Status = 'opening-soon' | 'open' | 'closes-today' | 'closed';

export function statusOf(r: Recruitment, nowMs: number): Status {
  const today = istToday(nowMs);
  if (today < r.start) return 'opening-soon';
  if (nowMs > deadlineMs(r)) return 'closed';
  if (today === r.end) return 'closes-today';
  return 'open';
}

/** Epoch ms of a 'YYYY-MM-DDTHH:mm' time in IST. */
export function istMs(isoLocal: string): number {
  const [d, t = '00:00'] = isoLocal.split('T');
  const [h, m] = t.split(':').map(Number);
  return Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10), h, m) - IST_OFFSET_MS;
}

/**
 * The moment the static HTML describes: our last check of the sources. Pages render statuses
 * as of this time, then the browser switches to the live clock.
 */
export const SNAPSHOT_MS = istMs(SITE_CHECKED_AT);

export function addDays(iso: string, days: number): string {
  const d = new Date(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10) + days));
  return d.toISOString().slice(0, 10);
}

/** Google Calendar link for an all-day reminder. */
export function reminderLink(r: Recruitment, day: string, label: string): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${r.orgShort} ${r.post}: ${label}`,
    dates: `${day.replace(/-/g, '')}/${addDays(day, 1).replace(/-/g, '')}`,
    details: `Last date to apply: ${formatDate(r.end)}${r.endTime ? `, ${formatTime(r.endTime)} IST` : ''}. Advt. ${r.advtNo}. Official notice: ${r.noticeUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
