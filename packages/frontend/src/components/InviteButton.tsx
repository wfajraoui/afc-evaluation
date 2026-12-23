import { useEffect, useState } from "react";
import { Alert, Button, Form, Input, Modal, Select, Typography } from "antd";
import { authApi } from "@/services/api";

export default function InviteButton() {
  const [role, setRole] = useState("member");
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    authApi
      .me()
      .then(({ data }) => setRole(data.role))
      .catch(() => setRole("member"));
  }, []);
  if (role !== "admin" && role !== "coach") return null;

  async function create(values: { email: string; role?: "member" | "coach" }) {
    setBusy(true);
    setError("");
    try {
      const { data } = await authApi.invite({
        email: values.email,
        role: values.role || "member",
      });
      setLink(window.location.origin + "/auth#invite=" + data.token);
    } catch (e: any) {
      setError(
        e.response?.status === 409
          ? "Compte ou invitation avec un autre rôle déjà existant."
          : "Impossible de créer cette invitation.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button style={{ marginRight: 16 }} onClick={() => setOpen(true)}>
        Inviter
      </Button>
      <Modal
        title="Inviter une personne"
        open={open}
        footer={null}
        destroyOnClose
        onCancel={() => {
          if (!busy) {
            setOpen(false);
            setLink("");
            setError("");
          }
        }}
      >
        {link ? (
          <>
            <p>
              Envoyez ce lien uniquement à la personne invitée. Il est valable
              48 heures et ne fonctionne qu’une fois.
            </p>
            <Typography.Paragraph copyable style={{ overflowWrap: "anywhere" }}>
              {link}
            </Typography.Paragraph>
          </>
        ) : (
          <Form layout="vertical" onFinish={create}>
            <Form.Item
              name="email"
              label="Adresse e-mail"
              rules={[{ required: true, type: "email" }]}
            >
              <Input type="email" />
            </Form.Item>
            {role === "admin" && (
              <Form.Item name="role" label="Rôle" initialValue="member">
                <Select
                  options={[
                    { value: "member", label: "Membre" },
                    { value: "coach", label: "Coach" },
                  ]}
                />
              </Form.Item>
            )}
            <p>
              Un nouveau lien remplace le précédent pour cette adresse et ce
              rôle.
            </p>
            {error && <Alert type="error" message={error} />}
            <Button type="primary" htmlType="submit" loading={busy}>
              Créer le lien
            </Button>
          </Form>
        )}
      </Modal>
    </>
  );
}
