import { useState } from 'react';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { Button, Empty, Input, Popconfirm, Spin, Alert, message } from 'antd';
import { gradeApi, competitorApi, weightCategoryApi } from '@/services/api';

const catalogs = {
  grades: { title: 'Grades', api: gradeApi },
  competitors: { title: 'Compétiteurs', api: competitorApi },
  'weight-categories': { title: 'Catégories de poids', api: weightCategoryApi },
};
type Row = { id: string; name: string };
export default function Catalog({ kind }: { kind: keyof typeof catalogs }) {
  const { title, api } = catalogs[kind];
  const cache = useQueryClient();
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  const reset = () => {
    setName('');
    setId('');
  };
  const list = useQuery({
    queryKey: [kind],
    queryFn: async (): Promise<Row[]> => (await api.getAll()).data,
  });
  const save = useMutation({
    mutationFn: async (remove?: string) => {
      const data = { name: name.trim() };
      if (remove) await api.delete(remove);
      else if (id) await api.update(id, data);
      else await api.create(data);
    },
    onSuccess: async () => {
      reset();
      await cache.invalidateQueries({ queryKey: [kind] });
      message.success('Modification enregistrée');
    },
    onError: () => message.error('Opération impossible. Vérifiez le nom et les candidats associés.'),
  });
  const duplicate = list.data?.some(
    (row) => row.id !== id && row.name.toLowerCase() === name.trim().toLowerCase(),
  );
  return (
    <main className="shell compact">
      <h1>{title}</h1>
      <form
        className="panel flow"
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim() && !duplicate && !save.isPending) save.mutate(undefined);
        }}
      >
        <label className="grow">
          {id ? 'Modifier le nom' : 'Nouveau nom'}
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            disabled={save.isPending}
            required
          />
        </label>
        <Button type="primary" htmlType="submit" disabled={!name.trim() || duplicate || save.isPending}>
          {id ? 'Enregistrer' : 'Ajouter'}
        </Button>
        {id && <Button onClick={reset}>Annuler</Button>}
      </form>
      {duplicate && <Alert type="warning" message="Ce nom existe déjà." />}
      {list.isLoading ? (
        <Spin />
      ) : list.isError ? (
        <Alert
          type="error"
          message="Chargement impossible"
          action={<Button onClick={() => list.refetch()}>Réessayer</Button>}
        />
      ) : (
        <section className="panel records">
          {!list.data?.length && <Empty description="Aucun élément" />}
          {list.data?.map((row) => (
            <article key={row.id} className="flow">
              <strong className="grow">{row.name}</strong>
              <Button
                disabled={save.isPending}
                onClick={() => {
                  setId(row.id);
                  setName(row.name);
                  window.scrollTo(0, 0);
                }}
              >
                Modifier
              </Button>
              <Popconfirm
                title={'Supprimer « ' + row.name + ' » ?'}
                okText="Supprimer"
                cancelText="Annuler"
                onConfirm={() => save.mutate(row.id)}
              >
                <Button danger disabled={!!id || save.isPending}>
                  Supprimer
                </Button>
              </Popconfirm>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
