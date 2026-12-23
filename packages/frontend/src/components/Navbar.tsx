import { useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, MenuProps } from 'antd';
import {
  HomeOutlined,
  BarChartOutlined,
  SettingOutlined,
  TrophyOutlined,
  UserOutlined,
  DatabaseOutlined,
} from '@ant-design/icons';
import InviteButton from "./InviteButton";
import { setAuthToken, getAuthToken } from '@/services/api';
import { useEffect, useState } from 'react';

const { Header } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!getAuthToken());

  useEffect(() => {
    setIsAuthenticated(!!getAuthToken());
  }, [location.pathname]);

  const items: MenuItem[] = [
    {
      key: '/',
      label: 'Accueil',
      icon: <HomeOutlined />,
    },
    {
      key: 'evaluations',
      label: 'Évaluations',
      icon: <BarChartOutlined />,
      disabled: true,
    },
    {
      key: 'admin',
      label: 'Administration',
      icon: <SettingOutlined />,
      children: [
        {
          key: '/admin/grades',
          label: 'Grades',
          icon: <TrophyOutlined />,
        },
        {
          key: '/admin/competitors',
          label: 'Compétiteurs',
          icon: <UserOutlined />,
        },
        {
          key: '/admin/weight-categories',
          label: 'Catégories de poids',
          icon: <DatabaseOutlined />,
        },
      ],
    },
    isAuthenticated
      ? {
          key: 'logout',
          label: 'Déconnexion',
          icon: <UserOutlined />,
        }
      : {
          key: '/auth',
          label: 'Connexion',
          icon: <UserOutlined />,
        },
  ];

  const handleMenuClick = (e: { key: string }) => {
    if (e.key === 'logout') {
      setAuthToken();
      navigate('/auth');
      return;
    }
    if (e.key !== 'evaluations' && e.key !== 'admin') {
      navigate(e.key);
    }
  };

  const getSelectedKeys = () => {
    const path = location.pathname;
    return [path];
  };

  return (
    <Header style={{ display: 'flex', alignItems: 'center', padding: '0 24px' }}>
      <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold', marginRight: '40px' }}>
        AFC Evaluation
      </div>
      <InviteButton />
      <Menu
        theme="dark"
        mode="horizontal"
        selectedKeys={getSelectedKeys()}
        items={items}
        onClick={handleMenuClick}
        style={{ flex: 1, minWidth: 0 }}
      />
    </Header>
  );
};

export default Navbar;
