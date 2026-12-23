import { lazy, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Alert, Button, Empty, Input, Pagination, Spin } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import type { Fighter } from '@afc-evaluation/shared';
import { fighterApi } from '@/services/api';
import { useProfile } from '@/components/Session';
import CandidateCard from '@/candidates/CandidateCard';
const FighterModal = lazy(() => import('@/components/FighterModal'));

export default function HomePage() {
  const me = useProfile();
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, parseInt(params.get('page') || '1') || 1);
  const search = params.get('search') || '';
  const [term, setTerm] = useState(search);
  const [editing, setEditing] = useState<Fighter | null>();
  useEffect(() => setTerm(search), [search]);
  const limit = 12;
  const list = useQuery({
    queryKey: ['fighters', search, page],
    queryFn: async () => (await fighterApi.getAll({ page, limit, search })).data,
  });
  const change = (page: number, search: string) => setParams({ page: String(page), search });
  const total = list.data?.total || 0;
  return (
    <main className="shell">
      <div className="flow heading">
        <div className="grow">
          <small>Effectif</small>
          <h1>Candidats {list.data && <span>{total}</span>}</h1>
        </div>
        {me.role !== 'member' && (
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setEditing(null)}>
            Ajouter un candidat
          </Button>
        )}
      </div>
      <form
        className="flow searchbar"
        onSubmit={(e) => {
          e.preventDefault();
          change(1, term.trim());
        }}
      >
        <Input
          className="grow"
          prefix={<SearchOutlined />}
          placeholder="Nom, grade, catégorie…"
          aria-label="Recherche"
          allowClear
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
            if (!e.target.value) change(1, '');
          }}
        />
        <Button htmlType="submit">Rechercher</Button>
      </form>
      {list.isLoading ? (
        <Spin />
      ) : list.isError ? (
        <Alert
          type="error"
          message="Impossible de charger les candidats."
          action={<Button onClick={() => list.refetch()}>Réessayer</Button>}
        />
      ) : !list.data?.data.length ? (
        <div className="panel">
          <Empty description={search ? 'Aucun résultat' : 'Aucun candidat'} />
          {search || page > 1 ? (
            <Button
              onClick={() => {
                setTerm('');
                change(1, '');
              }}
            >
              Tout afficher
            </Button>
          ) : (
            me.role === 'admin' && (
              <p className="hint">
                Avant le premier ajout, renseignez les grades, les types de compétiteurs et les
                catégories de poids dans le menu.
              </p>
            )
          )}
        </div>
      ) : (
        <div className="roster">
          {list.data.data.map((person) => (
            <CandidateCard key={person.id} person={person} edit={() => setEditing(person)} />
          ))}
        </div>
      )}
      <Pagination
        simple
        current={page}
        total={total}
        pageSize={limit}
        hideOnSinglePage
        showSizeChanger={false}
        onChange={(p) => change(p, search)}
      />
      {editing !== undefined && (
        <FighterModal
          fighter={editing}
          close={() => setEditing(undefined)}
          saved={() => {
            setEditing(undefined);
            if (!editing) {
              setTerm('');
              change(1, '');
            }
          }}
        />
      )}
    </main>
  );
}
