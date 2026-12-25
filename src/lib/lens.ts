export type Lens = 'analyst' | 'designer';

// Used when a project has no `lens` set: these types of work count as analyst work, the rest as design work.
const ANALYST_CATEGORIES = new Set(['Data analysis', 'Automation', 'Dashboard', 'Systems analysis']);

export const lensesOf = (data: { lens?: Lens[]; category: string }): Lens[] =>
  data.lens?.length ? data.lens : [ANALYST_CATEGORIES.has(data.category) ? 'analyst' : 'designer'];
