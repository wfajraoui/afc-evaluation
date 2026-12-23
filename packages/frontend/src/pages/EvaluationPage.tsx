import { Link, useParams, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Alert, Spin, Button } from 'antd';
import { useProfile } from '@/components/Session';
import { fighterApi, evaluationApi } from '@/services/api';
import Assessment from '@/evaluation/Assessment';

export default function EvaluationPage() {
  const { fighterId = '' } = useParams();
  const { search } = useLocation();
  const readOnly = useProfile().role === 'member';

  const person = useQuery({
    queryKey: ['fighter', fighterId],
    queryFn: async () => (await fighterApi.getById(fighterId)).data,
  });
  const assessment = useQuery({
    retry: 1,
    queryKey: ['evaluation', fighterId],
    queryFn: async () => (await evaluationApi.getByFighterId(fighterId)).data || null,
  });
  return (
    <main className="shell">
      <Link to={'/' + search}>← Candidats</Link>
      {person.isLoading || assessment.isLoading ? (
        <Spin />
      ) : !person.data || person.isError || assessment.isError ? (
        <Alert
          type="error"
          message="Impossible de charger la fiche."
          action={
            <Button
              onClick={() => {
                person.refetch();
                assessment.refetch();
              }}
            >
              Réessayer
            </Button>
          }
        />
      ) : (
        <>
          <div className="heading">
            <small>Évaluation {readOnly ? '· Lecture seule' : ''}</small>
            <h1>
              {person.data.firstName} {person.data.lastName}
            </h1>
            <p>
              {[person.data.grade?.name, person.data.competitor?.name, person.data.weightCategory?.name]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
          <Assessment
            key={fighterId}
            fighterId={fighterId}
            initial={assessment.data || undefined}
            readOnly={readOnly}
          />
        </>
      )}
    </main>
  );
}
