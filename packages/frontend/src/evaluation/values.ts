import type { Evaluation } from '@afc-evaluation/shared';
import { skillSections } from './skills';

// Form.Item creates blank objects for untouched skills. Mongo requires a status
// for every skill that is present. Keep false and zero in the other fields.
export function assessmentValues(values: Partial<Evaluation>, fighterId: string) {
  const groups = skillSections.map(({ key }) => {
    const group = values[key as keyof Evaluation];
    const entries = group && typeof group === 'object' ? Object.entries(group) : [];
    return [key, Object.fromEntries(entries.filter(([, skill]) => skill?.status))];
  });
  return { ...values, ...Object.fromEntries(groups), fighterId };
}
