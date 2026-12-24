import { Link, useNavigate } from 'react-router-dom';
import { Button, Dropdown } from 'antd';
import { MenuOutlined, TeamOutlined } from '@ant-design/icons';
import { setAuthToken } from '@/services/api';
import { useProfile } from './Session';
import { previewItems } from './RolePreview';
import { switchPreview } from '@/services/api';
import type { Role } from './Session';
import InviteButton from './InviteButton';

export default function Navbar() {
  const profile = useProfile();
  const navigate = useNavigate();
  const admin = profile.role === 'admin';
  const items = [
    { key: '/', label: 'Candidats' },
    ...(admin
      ? [
          { key: '/admin/team', label: 'Équipe et accès' },
          { key: '/admin/grades', label: 'Grades' },
          { key: '/admin/competitors', label: 'Compétiteurs' },
          { key: '/admin/weight-categories', label: 'Catégories de poids' },
        ]
      : []),
    {
      key: 'help',
      label: (
        <a href="/guide.html" target="_blank" rel="noopener noreferrer">
          Guide d’utilisation ↗
        </a>
      ),
    },
    ...(profile.owner || profile.preview ? previewItems : []),
    { key: 'logout', label: 'Déconnexion', danger: true },
  ];
  return (
    <header className="pulse-nav">
      <Link to="/" className="pulse-logo">
        AFC <span>Pulse</span>
      </Link>
      {admin && (
        <Link to="/admin/team" className="pulse-team">
          <TeamOutlined /> Équipe
        </Link>
      )}
      <InviteButton />
      <Dropdown
        trigger={['click']}
        menu={{
          items,
          onClick: ({ key }) => {
            if (key.startsWith('view-')) return switchPreview(key.slice(5) as Role);
            if (key === 'help') return;
            if (key === 'logout') {
              setAuthToken();
              window.location.replace('/auth');
            } else navigate(key);
          },
        }}
      >
        <Button aria-label="Menu" type="text" icon={<MenuOutlined />} />
      </Dropdown>
    </header>
  );
}
