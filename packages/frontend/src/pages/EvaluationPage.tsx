import {  useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Card,
  Form,
  Radio,
  Input,
  Button,
  Typography,
  Row,
  Col,
  Avatar,
  Space,
  Switch,
  InputNumber,
  message,
  Spin,
} from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import {  SkillStatus, Evaluation } from '@afc-evaluation/shared';
import { fighterApi, evaluationApi } from '@/services/api';

const { Title, Text } = Typography;

const EvaluationPage = () => {
  const { fighterId } = useParams<{ fighterId: string }>();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  // Fetch fighter data
  const { data: fighter, isLoading: fighterLoading } = useQuery({
    queryKey: ['fighter', fighterId],
    queryFn: async () => {
      if (!fighterId) throw new Error('Fighter ID is required');
      const response = await fighterApi.getById(fighterId);
      return response.data;
    },
    enabled: !!fighterId,
  });

  // Fetch existing evaluation
  const { data: evaluation, isLoading: evaluationLoading } = useQuery({
    queryKey: ['evaluation', fighterId],
    queryFn: async () => {
      if (!fighterId) return null;
      try {
        const response = await evaluationApi.getByFighterId(fighterId);
        return response.data;
      } catch (error) {
        // No evaluation exists yet
        return null;
      }
    },
    enabled: !!fighterId,
  });

  // Mutation for saving evaluation
  const saveEvaluationMutation = useMutation({
    mutationFn: async (evaluationData: Partial<Evaluation>) => {
      if (evaluation?.id) {
        return evaluationApi.update(evaluation.id, evaluationData);
      } else {
        return evaluationApi.create(evaluationData);
      }
    },
    onSuccess: () => {
      message.success('Évaluation sauvegardée avec succès!');
      queryClient.invalidateQueries({ queryKey: ['evaluation', fighterId] });
    },
    onError: () => {
      message.error('Erreur lors de la sauvegarde de l\'évaluation');
    },
  });

  // Load evaluation data into form when available
  useEffect(() => {
    if (evaluation) {
      form.setFieldsValue(evaluation);
    }
  }, [evaluation, form]);

  const cleanFormData = (data: any): any => {
    if (data === null || data === undefined) {
      return undefined;
    }
    
    if (typeof data !== 'object' || data instanceof Date) {
      return data;
    }
    
    if (Array.isArray(data)) {
      const cleaned = data.map(cleanFormData).filter(item => item !== undefined);
      return cleaned.length > 0 ? cleaned : undefined;
    }
    
    const cleaned: any = {};
    let hasValidFields = false;
    
    for (const [key, value] of Object.entries(data)) {
      const cleanedValue = cleanFormData(value);
      if (cleanedValue !== undefined) {
        cleaned[key] = cleanedValue;
        hasValidFields = true;
      }
    }
    
    return hasValidFields ? cleaned : undefined;
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      console.log('Raw form values:', values);
      const cleanedValues = cleanFormData(values);
      console.log('Cleaned values:', cleanedValues);
      const evaluationData = {
        fighterId: fighterId!,
        ...cleanedValues,
      };
      console.log('Final evaluation data:', evaluationData);
      await saveEvaluationMutation.mutateAsync(evaluationData);
    } catch (error) {
      console.error('Form submission error:', error);
      message.error('Veuillez remplir tous les champs obligatoires');
    }
  };

  const skillSections = [
    {
      title: '1- Partie Techniques',
      color: '#52c41a',
      skills: [
        { key: 'boxing', label: 'Boxe (précision, timing)' },
        { key: 'kickboxing', label: 'Kickboxing (variété, impact)' },
        { key: 'clinch', label: 'Clinch (efficacité, contrôle)' },
        { key: 'wrestling', label: 'Lutte (takedown, défense)' },
        { key: 'grappling', label: 'Grappling (transitions, contrôle)' },
        { key: 'jiujitsu', label: 'Jiu-Jitsu (soumissions, escapes)' },
        { key: 'technicalGlobal', label: 'Globalité Technique :' },
      ],
    },
    {
      title: '2- Partie Physique',
      color: '#1890ff',
      skills: [
        { key: 'strength', label: 'Force' },
        { key: 'endurance', label: 'Endurance' },
        { key: 'speedExplosiveness', label: 'Vitesse / Explosivité' },
        { key: 'mobilityAgility', label: 'Mobilité / Agilité' },
        { key: 'recoveryResilience', label: 'Récupération / Résilience' },
        { key: 'physicalGlobal', label: 'Globalité Physique :' },
      ],
    },
    {
      title: '3- Partie Mental-Comportement',
      color: '#722ed1',
      skills: [
        { key: 'stressManagement', label: 'Gestion du stress' },
        { key: 'motivationDetermination', label: 'Motivation / Détermination' },
        { key: 'concentrationFocus', label: 'Concentration / Focus' },
        { key: 'reactivityAdaptability', label: 'Réactivité / Adaptabilité' },
        { key: 'attitudeRespect', label: 'Attitude / Respect' },
        { key: 'assiduityRegularity', label: 'Assiduité / Régularité' },
        { key: 'psychologicalGlobal', label: 'Globalité Psychologique :' },
      ],
    },
    {
      title: '4- Partie Stratégie',
      color: '#fa541c',
      skills: [
        { key: 'opponentReading', label: 'Lecture de l\'adversaire' },
        { key: 'adaptationDuringFight', label: 'Adaptation pendant le combat' },
        { key: 'distanceManagement', label: 'Gestion de la distance' },
        { key: 'comboChoice', label: 'Choix des enchaînements / combos' },
        { key: 'decisionUnderPressure', label: 'Prise de décision sous pression' },
        { key: 'strategicGlobal', label: 'Globalité Stratégique :' },
      ],
    },
  ];

  const renderSkillSection = (section: any, categoryKey: string) => (
    <Card
      key={section.title}
      title={section.title}
      style={{ marginBottom: 24 }}
      styles={{ header: { backgroundColor: section.color, color: 'white' } }}
    >
      {section.skills.map((skill: any) => (
        <Row key={skill.key} gutter={16} style={{ marginBottom: 16 }}>
          <Col span={6}>
            <Text strong>{skill.label}</Text>
          </Col>
          <Col span={6}>
            <Form.Item
              name={[categoryKey, skill.key, 'status']}
              style={{ marginBottom: 0 }}
            >
              <Radio.Group size="small">
                <Radio value={SkillStatus.ACQUIRED}>acquis</Radio>
                <Radio value={SkillStatus.NOT_ACQUIRED}>non acquis</Radio>
                <Radio value={SkillStatus.IN_PROGRESS}>en cours</Radio>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name={[categoryKey, skill.key, 'improvementArea']}
              style={{ marginBottom: 0 }}
            >
              <Input placeholder="Axes d'amélioration" />
            </Form.Item>
          </Col>
        </Row>
      ))}
    </Card>
  );

  if (fighterLoading || evaluationLoading) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <p>Chargement des données...</p>
      </div>
    );
  }

  if (!fighter) {
    return (
      <div className="page-container">
        <div className="page-header">
          <Space>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate('/')}
            >
              Retour
            </Button>
            <Title level={2} style={{ margin: 0 }}>Fighter non trouvé</Title>
          </Space>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <Space>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/')}
          >
            Retour
          </Button>
          <Title level={2} style={{ margin: 0 }}>Évaluation</Title>
        </Space>
      </div>

      {/* Fighter Info */}
      <Card style={{ marginBottom: 24 }}>
        <Row align="middle">
          <Col span={4}>
            <Avatar
              size={120}
              src={fighter.photoUrl}
              className="fighter-photo"
              style={{ backgroundColor: '#1890ff', fontSize: '32px' }}
            >
              {fighter.firstName.charAt(0) + fighter.lastName.charAt(0)}
            </Avatar>
          </Col>
          <Col span={20}>
            <Title level={3} style={{ margin: 0 }}>
              {`${fighter.firstName} ${fighter.lastName}`}
            </Title>
            <Text type="secondary">
              Date de naissance: {new Date(fighter.birthDate).toLocaleDateString('fr-FR')}
            </Text>
            <br />
            <Text type="secondary">
              Sexe: {fighter.gender}
            </Text>
          </Col>
        </Row>
      </Card>

      {/* Evaluation Form */}
      <Form form={form} layout="vertical">
        {/* Technical Skills */}
        {renderSkillSection(skillSections[0], 'technicalSkills')}

        {/* Physical Skills */}
        {renderSkillSection(skillSections[1], 'physicalSkills')}

        {/* Mental Behavioral Skills */}
        {renderSkillSection(skillSections[2], 'mentalBehavioralSkills')}

        {/* Strategic Skills */}
        {renderSkillSection(skillSections[3], 'strategicSkills')}

        {/* Weight Regularity */}
        <Card
          title="Régularité du poids"
          style={{ marginBottom: 24 }}
          styles={{ header: { backgroundColor: '#13c2c2', color: 'white' } }}
        >
          <Row gutter={16} align="middle">
            <Col span={6}>
              <Form.Item
                name={['weightRegularity', 'isRegular']}
                label="Régularité du poids"
                valuePropName="checked"
              >
                <Switch checkedChildren="Oui" unCheckedChildren="Non" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name={['weightRegularity', 'maxWeight']}
                label="Poids max :"
              >
                <InputNumber
                  placeholder="Poids en kg"
                  min={0}
                  max={200}
                  step={0.1}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* Fight Aptitude */}
        <Card
          title="RÉSULTAT d'aptitude à combattre"
          style={{ marginBottom: 24 }}
          styles={{ header: { backgroundColor: '#f5222d', color: 'white' } }}
        >
          <Form.Item
            name="fightAptitude"
            valuePropName="checked"
          >
            <Switch
              checkedChildren="Oui"
              unCheckedChildren="Non"
            />
          </Form.Item>
          <Text type="secondary">
            Fiche remplie par : + date
          </Text>
        </Card>

        {/* Save Button */}
        <div style={{ textAlign: 'center' }}>
          <Button
            type="primary"
            size="large"
            onClick={handleSubmit}
            loading={saveEvaluationMutation.isPending}
            style={{ minWidth: 200 }}
          >
            Sauvegarder l'évaluation
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default EvaluationPage;
