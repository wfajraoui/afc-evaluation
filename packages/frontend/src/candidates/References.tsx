import { useQuery } from '@tanstack/react-query';
import { Form, Select, Button, Alert } from 'antd';
import { gradeApi, competitorApi, weightCategoryApi } from '@/services/api';

const sources = [
  ['gradeId', 'Grade', 'grades', gradeApi],
  ['competitorId', 'Compétiteur', 'competitors', competitorApi],
  ['weightCategoryId', 'Catégorie de poids', 'weight-categories', weightCategoryApi],
] as const;
function Reference({ source: [name, label, key, api] }: { source: (typeof sources)[number] }) {
  const query = useQuery({
    queryKey: [key],
    queryFn: async (): Promise<{ id: string; name: string }[]> => (await api.getAll()).data,
  });
  return (
    <div>
      <Form.Item
        name={name}
        label={label}
        rules={[{ required: true, message: 'Sélection obligatoire' }]}
      >
        <Select
          loading={query.isLoading}
          placeholder="Sélectionner"
          optionFilterProp="label"
          showSearch
          options={query.data?.map((item) => ({ label: item.name, value: item.id }))}
        />
      </Form.Item>
      {query.isError ? (
        <Button onClick={() => query.refetch()}>Réessayer</Button>
      ) : (
        query.data?.length === 0 && (
          <Alert
            type="warning"
            message="Liste vide. Un administrateur doit ajouter une valeur dans le menu."
          />
        )
      )}
    </div>
  );
}
export default function References() {
  return (
    <>
      {sources.map((source) => (
        <Reference key={source[0]} source={source} />
      ))}
    </>
  );
}
