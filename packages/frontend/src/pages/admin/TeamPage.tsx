import { useState } from 'react';
import { Alert, Button, Input, Select, Spin } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import api from '@/services/api';
import { useProfile } from '@/components/Session';

import { TeamList, type Person, names } from '../../components/TeamList';
export default function TeamPage() {
  const me = useProfile();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const team = useQuery({
    queryKey: ['team', me.userId],
    queryFn: async () => (await api.get<Person[]>('/auth/team')).data,
    refetchOnWindowFocus: true,
    retry: false,
  });
  const people = team.data || [];
  const admins = people.filter((p) => !p.expiresAt && p.role === 'admin').length;
  const pending = people.filter((p) => p.expiresAt).length;
  const visible = people.filter(
    (p) =>
      p.email.includes(search.trim().toLowerCase()) &&
      (filter === 'all' || (p.expiresAt ? 'pending' : p.role) === filter),
  );
  return (
    <main className="team-page">
      <div className="team-title">
        <h1>Équipe et accès</h1>
        <Button icon={<ReloadOutlined />} onClick={() => team.refetch()} loading={team.isFetching}>
          Actualiser
        </Button>
      </div>
      <p>
        {me.owner
          ? 'Vous êtes propriétaire. Pour ajouter un administrateur, invitez la personne, vérifiez son compte après inscription puis modifiez son rôle.'
          : 'Seul le propriétaire peut modifier les rôles.'}
      </p>
      {team.isError ? (
        <Alert type="error" message="Impossible de charger l’équipe." />
      ) : team.isLoading ? (
        <Spin />
      ) : (
        <>
          <section className="team-stats">
            <div>
              <b>{people.length - pending}</b>Compte{people.length - pending === 1 ? '' : 's'} actif
              {people.length - pending === 1 ? '' : 's'}
            </div>
            <div>
              <b>{admins}</b>Admin{admins === 1 ? '' : 's'} actif{admins === 1 ? '' : 's'}
            </div>
            <div>
              <b>{pending}</b>Invitations non utilisées
            </div>
          </section>
          {admins === 1 && me.owner && (
            <Alert
              showIcon
              type="info"
              message="Vous êtes le seul administrateur. Votre accès est protégé."
            />
          )}
          <div className="team-tools">
            <Input
              prefix={<SearchOutlined />}
              placeholder="Rechercher une adresse e-mail"
              aria-label="Rechercher"
              allowClear
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Select
              aria-label="Filtrer les comptes"
              value={filter}
              onChange={setFilter}
              options={Object.entries({
                all: 'Tous les comptes',
                ...names,
                pending: 'Invitations',
              }).map(([value, label]) => ({ value, label }))}
            />
          </div>
          <TeamList visible={visible} refresh={() => team.refetch()} />
        </>
      )}
    </main>
  );
}
