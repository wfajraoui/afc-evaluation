import { Button } from 'antd';
import { switchPreview } from '@/services/api';
import { useProfile } from './Session';

const labels = { admin: 'Administrateur', coach: 'Coach', member: 'Membre' };
export const previewItems = Object.entries(labels).map(([role, label]) => ({
  key: 'view-' + role,
  label: 'Voir comme · ' + label,
}));

export function RolePreview() {
  const { role } = useProfile();
  return (
    <aside style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexWrap: 'wrap', gap: 8, padding: 8, background: '#fff3ce', color: '#573900',
    }}>
      <strong>{labels[role]} · Lecture seule</strong>
      <Button size="small" onClick={() => switchPreview()}>Quitter l’aperçu</Button>
    </aside>
  );
}
