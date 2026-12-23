import { useState } from "react";
import {
  Alert,
  Button,
  Empty,
  Input,
  Modal,
  Select,
  Spin,
  Tag,
  message,
} from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";
import { useProfile, type Role } from "@/components/Session";

type Person = {
  id: string;
  email: string;
  role: Role;
  owner: boolean;
  expiresAt?: string;
};
const names = { admin: "Administrateur", coach: "Coach", member: "Membre" };
const rights = {
  admin:
    "Gère les candidats, les évaluations, les référentiels et les invitations. Seul le propriétaire peut modifier les rôles.",
  coach: "Gère les candidats et les évaluations. Peut inviter des membres.",
  member:
    "Consulte les données en lecture seule. Ne peut pas inviter de personnes.",
};
export default function TeamPage() {
  const me = useProfile();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const team = useQuery({
    queryKey: ["team", me.userId],
    queryFn: async () => (await api.get<Person[]>("/auth/team")).data,
    refetchOnWindowFocus: true,
    retry: false,
  });
  const people = team.data || [];
  const admins = people.filter(
    (p) => !p.expiresAt && p.role === "admin",
  ).length;
  const pending = people.filter((p) => p.expiresAt).length;
  const visible = people.filter(
    (p) =>
      p.email.includes(search.trim().toLowerCase()) &&
      (filter === "all" || (p.expiresAt ? "pending" : p.role) === filter),
  );
  function confirm(p: Person, role?: Role) {
    Modal.confirm({
      title: role
        ? "Attribuer le rôle « " + names[role] + " » ?"
        : "Révoquer cette invitation ?",
      content: (
        <>
          <strong style={{ overflowWrap: "anywhere" }}>{p.email}</strong>
          <p>
            {role
              ? rights[role]
              : "Ce lien cessera de fonctionner immédiatement."}
          </p>
        </>
      ),
      okText: role ? "Confirmer" : "Révoquer",
      cancelText: "Annuler",
      okButtonProps: {
        danger: !role || role === "admin" || p.role === "admin",
      },
      async onOk() {
        try {
          await api.post(role ? "/auth/role" : "/auth/revoke", {
            id: p.id,
            role,
          });
          message.success(role ? "Rôle mis à jour" : "Invitation révoquée");
        } catch {
          message.error(
            "Modification impossible. Vérifiez le statut du compte.",
          );
        }
        await team.refetch();
      },
    });
  }
  return (
    <main className="team-page">
      <div className="team-title">
        <h1>Équipe et accès</h1>
        <Button
          icon={<ReloadOutlined />}
          onClick={() => team.refetch()}
          loading={team.isFetching}
        >
          Actualiser
        </Button>
      </div>
      <p>
        {me.owner
          ? "Vous êtes propriétaire. Pour ajouter un administrateur, invitez la personne, vérifiez son compte après inscription puis modifiez son rôle."
          : "Seul le propriétaire peut modifier les rôles."}
      </p>
      {team.isError ? (
        <Alert type="error" message="Impossible de charger l’équipe." />
      ) : team.isLoading ? (
        <Spin />
      ) : (
        <>
          <section className="team-stats">
            <div>
              <b>{people.length - pending}</b>Comptes actifs
            </div>
            <div>
              <b>{admins}</b>Admins actifs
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
                all: "Tous les comptes",
                ...names,
                pending: "Invitations",
              }).map(([value, label]) => ({ value, label }))}
            />
          </div>
          <section className="team-list">
            {!visible.length && <Empty description="Aucun résultat" />}
            {visible.map((p) => (
              <article key={p.id}>
                <div>
                  <strong>{p.email}</strong>
                  {p.id === me.userId && " (vous)"}
                  <div>
                    <Tag
                      color={
                        p.owner
                          ? "purple"
                          : p.role === "admin"
                            ? "blue"
                            : "default"
                      }
                    >
                      {p.owner ? "Propriétaire" : names[p.role]}
                    </Tag>
                    {p.expiresAt
                      ? Date.parse(p.expiresAt) <= Date.now()
                        ? "Invitation expirée"
                        : "Expire le " +
                          new Date(p.expiresAt).toLocaleString("fr-FR")
                      : "Actif"}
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
                      aria-label={"Rôle de " + p.email}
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
        </>
      )}
    </main>
  );
}
