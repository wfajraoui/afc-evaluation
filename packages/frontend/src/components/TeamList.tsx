import { Modal, Button, Empty, Tag, Select, message } from 'antd';
import { useProfile, type Role } from './Session';
import api from '@/services/api';
export type Person = {
  id: string;
  email: string;
  role: Role;
  owner: boolean;
  expiresAt?: string;
};
export const names = { admin: 'Administrateur', coach: 'Coach', member: 'Membre' };
const rights = {
  admin:
    'Gère les candidats, les évaluations, les référentiels et les invitations. Seul le propriétaire peut modifier les rôles.',
  coach: 'Gère les candidats et les évaluations. Peut inviter des membres.',
  member: 'Consulte les données en lecture seule. Ne peut pas inviter de personnes.',
};
export function TeamList({ visible, refresh }: { visible: Person[]; refresh: () => Promise<unknown> }) {
  const me = useProfile();
  function confirm(p: Person, role?: Role) {
    Modal.confirm({
      title: role ? 'Attribuer le rôle « ' + names[role] + ' » ?' : 'Révoquer cette invitation ?',
      content: (
        <>
          <strong style={{ overflowWrap: 'anywhere' }}>{p.email}</strong>
          <p>{role ? rights[role] : 'Ce lien cessera de fonctionner immédiatement.'}</p>
        </>
      ),
      okText: role ? 'Confirmer' : 'Révoquer',
      cancelText: 'Annuler',
      okButtonProps: {
        danger: !role || role === 'admin' || p.role === 'admin',
      },
      async onOk() {
        try {
          await api.post(role ? '/auth/role' : '/auth/revoke', {
            id: p.id,
            role,
          });
          message.success(role ? 'Rôle mis à jour' : 'Invitation révoquée');
        } catch {
          message.error('Modification impossible. Vérifiez le statut du compte.');
        }
        await refresh();
      },
    });
  }
  return (
    <section className="team-list">
      {!visible.length && <Empty description="Aucun résultat" />}
      {visible.map((p) => (
        <article key={p.id}>
          <div>
            <strong>{p.email}</strong>
            {p.id === me.userId && ' (vous)'}
            <div>
              <Tag color={p.owner ? 'purple' : p.role === 'admin' ? 'blue' : 'default'}>
                {p.owner ? 'Propriétaire' : names[p.role]}
              </Tag>
              {p.expiresAt
                ? Date.parse(p.expiresAt) <= Date.now()
                  ? 'Invitation expirée'
                  : 'Expire le ' + new Date(p.expiresAt).toLocaleString('fr-FR')
                : 'Actif'}
            </div>
          </div>
          {p.expiresAt ? (
            <Button danger onClick={() => confirm(p)}>
              Révoquer
            </Button>
          ) : (
            me.owner &&
            !p.owner && (
              <Select
                aria-label={'Rôle de ' + p.email}
                value={p.role}
                onChange={(v: Role) => confirm(p, v)}
                options={Object.entries(names).map(([value, label]) => ({
                  value,
                  label,
                }))}
              />
            )
          )}
        </article>
      ))}
    </section>
  );
}
