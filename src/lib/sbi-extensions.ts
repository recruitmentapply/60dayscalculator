// ============================================
// SBI Specialist Cadre Officer (SCO) advertisements of 2026-27: printed last date vs final last date.
//
// Source for each row: the advertisement PDF (printed last date) and the SBI careers page
// "current openings" (final last date, extension notice or corrigendum), both read on CHECKED_ON.
// Only advertisements whose application window has closed are counted.
// ============================================

export interface ScoDeadline {
  advt: string;
  post: string;
  /** Last date printed in the advertisement. */
  printed: string;
  /** Last date after any extension, as shown on the SBI careers page. */
  final: string;
  /** Where the extension was announced, if any. */
  how?: string;
}

export const SBI_SCO_CHECKED_ON = '2026-12-03';
export const SBI_CAREERS = 'https://sbi.bank.in/web/careers/current-openings';

export const SBI_SCO_DEADLINES: ScoDeadline[] = [
  { advt: 'CRPD/SCO/2026-27/20', post: 'Dean, Faculty & Marketing Executive (contract)', printed: '2026-10-06', final: '2026-10-16', how: 'Extension notice on the careers page' },
  { advt: 'CRPD/SCO/2026-27/22', post: 'Specialist Cadre Officers (contract)', printed: '2026-10-06', final: '2026-10-16', how: 'Extension notice on the careers page' },
  { advt: 'CRPD/SCO/2026-27/24', post: 'Specialist Cadre Officer, Digital Marketing (contract)', printed: '2026-10-21', final: '2026-11-04', how: 'Extension notice on the careers page' },
  { advt: 'CRPD/SCO/2026-27/25', post: 'Wealth Management & Premier Banking (contract)', printed: '2026-10-21', final: '2026-11-04', how: 'Extension notice on the careers page' },
  { advt: 'CRPD/SCO/2026-27/30', post: 'GM & Chief AI Officer (fixed term)', printed: '2026-11-09', final: '2026-11-16', how: 'Corrigendum PDF' },
  { advt: 'CRPD/SCO/2026-27/26', post: 'Chief Manager / Manager, Product & Research (regular)', printed: '2026-11-23', final: '2026-11-23' },
  { advt: 'CRPD/SCO/2026-27/27', post: 'Risk Specialist (regular)', printed: '2026-11-23', final: '2026-11-23' },
  { advt: 'CRPD/SCO/2026-27/28', post: 'Manager / Deputy Manager (Security) (regular)', printed: '2026-11-25', final: '2026-12-02', how: 'Extension notice on the careers page' },
  { advt: 'CRPD/SCO/2026-27/29', post: 'Assistant Manager – Engineer (Fire) (regular)', printed: '2026-11-25', final: '2026-12-02', how: 'Extension notice on the careers page' },
];
