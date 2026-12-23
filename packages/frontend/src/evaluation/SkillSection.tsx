import { Form, Input, Radio } from 'antd';
import { SkillStatus } from '@afc-evaluation/shared';
import { skillSections } from './skills';
type Props = { section: (typeof skillSections)[number] };
export default function SkillSection({ section }: Props) {
  return (
    <section className="panel skills" id={section.key}>
      <h2>{section.title}</h2>
      {section.skills.map((skill) => {
        const field = [section.key, skill.key];
        return (
          <div key={skill.key} className="criterion">
            <strong>{skill.label}</strong>
            <Form.Item
              name={[...field, 'status']}
              dependencies={[[...field, 'improvementArea']]}
              rules={[
                ({ getFieldValue }) => ({
                  validator: (_, value) =>
                    !value && getFieldValue([...field, 'improvementArea'])?.trim()
                      ? Promise.reject('Sélectionnez un niveau.')
                      : Promise.resolve(),
                }),
              ]}
            >
              <Radio.Group
                aria-label={skill.label}
                optionType="button"
                buttonStyle="solid"
                options={[SkillStatus.NOT_ACQUIRED, SkillStatus.IN_PROGRESS, SkillStatus.ACQUIRED].map(
                  (value) => ({ value, label: value }),
                )}
              />
            </Form.Item>
            <Form.Item name={[...field, 'improvementArea']}>
              <Input
                aria-label={'Notes ' + skill.label}
                placeholder="Axes d’amélioration"
                maxLength={1000}
              />
            </Form.Item>
          </div>
        );
      })}
    </section>
  );
}
