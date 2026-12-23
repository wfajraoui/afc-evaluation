import { useUnsaved } from './useUnsaved';
import { assessmentValues } from './values';
import { Button, Form, InputNumber, Switch, message } from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Evaluation } from '@afc-evaluation/shared';
import { evaluationApi } from '@/services/api';
import { skillSections } from './skills';
import SkillSection from './SkillSection';

type Props = { fighterId: string; initial?: Evaluation; readOnly: boolean };
export default function Assessment({ fighterId, initial, readOnly }: Props) {
  const cache = useQueryClient();
  const { dirty: changed, setDirty: setChanged } = useUnsaved();
  const save = useMutation({
    mutationFn: async (values: Partial<Evaluation>) => {
      const data = assessmentValues(values, fighterId);
      return initial?.id ? evaluationApi.update(initial.id, data) : evaluationApi.create(data);
    },
    onSuccess: ({ data }) => {
      cache.setQueryData(['evaluation', fighterId], data);
      setChanged(false);
      message.success('Évaluation enregistrée');
    },
    onError: () =>
      message.error('Échec de l’enregistrement. Vos modifications restent dans le formulaire.'),
  });
  return (
    <Form
      layout="vertical"
      disabled={readOnly || save.isPending}
      initialValues={initial || {}}
      scrollToFirstError
      onValuesChange={() => {
        setChanged(true);
      }}
      onFinish={(v) => save.mutate(v)}
    >
      {skillSections.map((section) => (
        <SkillSection key={section.key} section={section} />
      ))}
      <section className="panel fields">
        <Form.Item
          name={['weightRegularity', 'isRegular']}
          label="Poids régulier"
          valuePropName="checked"
        >
          <Switch />
        </Form.Item>
        <Form.Item name={['weightRegularity', 'maxWeight']} label="Poids maximal (kg)">
          <InputNumber min={0} max={200} step={0.1} />
        </Form.Item>
        <Form.Item name="fightAptitude" label="Aptitude à combattre" valuePropName="checked">
          <Switch />
        </Form.Item>
      </section>
      {!readOnly && (
        <footer className="save-bar">
          <span role="status">
            {changed ? 'Modifications en attente' : initial?.id ? 'Enregistrée' : 'Nouvelle évaluation'}
          </span>
          <Button type="primary" htmlType="submit" disabled={!changed} loading={save.isPending}>
            Enregistrer
          </Button>
        </footer>
      )}
    </Form>
  );
}
