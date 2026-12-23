import { usePortrait } from '@/candidates/usePortrait';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Form, Modal, Input, Select, Switch, message } from 'antd';
import { Gender, type Fighter } from '@afc-evaluation/shared';
import { fighterApi } from '@/services/api';
import Photo from '@/candidates/Photo';
import References from '@/candidates/References';

type Props = { fighter: Fighter | null; close: () => void; saved: () => void };
const required = [{ required: true, whitespace: true, message: 'Champ obligatoire' }];
export default function FighterModal({ fighter: p, close, saved }: Props) {
  const [form] = Form.useForm();
  const [photo, setPhoto] = useState<File>();
  const cache = useQueryClient();
  const save = useMutation({
    mutationFn: async (values: Record<string, string | boolean>) => {
      const body = new FormData();
      for (const [key, value] of Object.entries(values))
        if (value != null) body.append(key, String(value).trim());
      if (photo) body.append('photo', photo);
      return p ? fighterApi.update(p.id, body) : fighterApi.create(body);
    },
    onSuccess: () => {
      void cache.invalidateQueries({ queryKey: ['fighters'] });
      if (p) void cache.invalidateQueries({ queryKey: ['fighter', p.id] });
      message.success({ key: 'candidate', content: 'Fiche enregistrée', duration: 1.5 });
      saved();
    },
    onError: () => message.error('Enregistrement impossible. Vérifiez les champs et la photo.'),
  });
  return (
    <Modal
      open
      title={p ? 'Modifier la fiche' : 'Ajouter un candidat'}
      onCancel={() => {
        if (!save.isPending) close();
      }}
      okText="Enregistrer"
      cancelText="Annuler"
      confirmLoading={save.isPending}
      onOk={() => form.submit()}
      maskClosable={false}
    >
      <Photo src={usePortrait(p?.id, p?.photoUrl)} select={setPhoto} />
      <Form
        form={form}
        layout="vertical"
        disabled={save.isPending}
        scrollToFirstError
        initialValues={{
          ...p,
          birthDate: p && String(p.birthDate).slice(0, 10),
          gradeId: p?.grade?.id,
          competitorId: p?.competitor?.id,
          weightCategoryId: p?.weightCategory?.id,
          documentsUpToDate: p?.documentsUpToDate ?? false,
        }}
        onFinish={(values) => save.mutate(values)}
      >
        <div className="fields">
          <Form.Item name="firstName" label="Prénom" rules={required}>
            <Input maxLength={80} />
          </Form.Item>
          <Form.Item name="lastName" label="Nom" rules={required}>
            <Input maxLength={80} />
          </Form.Item>
          <Form.Item
            name="birthDate"
            label="Date de naissance"
            rules={[
              ...required,
              {
                validator: (_, v) =>
                  v && new Date(v) > new Date() ? Promise.reject('Date future') : Promise.resolve(),
              },
            ]}
          >
            <Input type="date" />
          </Form.Item>
          <Form.Item name="gender" label="Sexe" rules={required}>
            <Select options={Object.values(Gender).map((value) => ({ value, label: value }))} />
          </Form.Item>
          <References />
          <Form.Item name="documentsUpToDate" label="Documents à jour" valuePropName="checked">
            <Switch />
          </Form.Item>
        </div>
        <Form.Item
          name="palmares"
          label="Palmarès"
          rules={[{ pattern: /^https?:\/\/\S+$/i, message: 'Lien HTTP ou HTTPS requis' }]}
        >
          <Input placeholder="https://…" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
