import { usePortrait } from '@/candidates/usePortrait';
import { Avatar, Button, Tag } from 'antd';
import { Link } from 'react-router-dom';
import type { Fighter } from '@afc-evaluation/shared';
import { useProfile } from '@/components/Session';

export default function CandidateCard({ person: p, edit }: { person: Fighter; edit: () => void }) {
  const canEdit = useProfile().role !== 'member';
  return (
    <article className="panel candidate">
      <div className="identity">
        <Avatar size={48} src={usePortrait(p.id, p.photoUrl)}>
          {p.firstName[0]}
          {p.lastName[0]}
        </Avatar>
        <div>
          <h2>
            {p.firstName} {p.lastName}
          </h2>
          <small>
            {new Date(p.birthDate).toLocaleDateString('fr-FR', { timeZone: 'UTC' })} · {p.gender}
          </small>
        </div>
      </div>
      <dl>
        {[
          ['Grade', p.grade?.name],
          ['Compétiteur', p.competitor?.name],
          ['Poids', p.weightCategory?.name],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value || 'Non renseigné'}</dd>
          </div>
        ))}
      </dl>
      <div className="flow">
        <Tag color={p.documentsUpToDate ? 'green' : 'orange'}>
          {p.documentsUpToDate ? 'Documents à jour' : 'Documents à vérifier'}
        </Tag>
        {p.palmares && /^https?:\/\//i.test(p.palmares) && (
          <a href={p.palmares} target="_blank" rel="noopener noreferrer">
            Palmarès ↗
          </a>
        )}
      </div>
      <footer className="flow">
        <Link className="cta" to={'/evaluation/' + p.id + window.location.search}>
          {canEdit ? 'Évaluer' : 'Consulter'}
        </Link>
        {canEdit && <Button onClick={edit}>Modifier</Button>}
      </footer>
    </article>
  );
}
