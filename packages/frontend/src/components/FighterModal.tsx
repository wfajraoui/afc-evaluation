import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Switch,
  Upload,
  Avatar,
  message,
  Spin,
} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { Fighter, Gender } from '@afc-evaluation/shared';
import { gradeApi, competitorApi, weightCategoryApi } from '@/services/api';
import dayjs from 'dayjs';

const { Option } = Select;

interface FighterModalProps {
  visible: boolean;
  fighter?: Fighter;
  onSave: (fighter: Fighter) => void;
  onCancel: () => void;
}

const FighterModal: React.FC<FighterModalProps> = ({
  visible,
  fighter,
  onSave,
  onCancel,
}) => {
  const [form] = Form.useForm();
  const [photoPreview, setPhotoPreview] = useState<string | undefined>();
  const [avatarInitial, setAvatarInitial] = useState<string>('P');

  // Fetch data from APIs instead of mocked data
  const { data: grades = [], isLoading: gradesLoading } = useQuery({
    queryKey: ['grades'],
    queryFn: async () => {
      const response = await gradeApi.getAll();
      return response.data;
    },
  });

  const { data: competitors = [], isLoading: competitorsLoading } = useQuery({
    queryKey: ['competitors'],
    queryFn: async () => {
      const response = await competitorApi.getAll();
      return response.data;
    },
  });

  const { data: weightCategories = [], isLoading: weightCategoriesLoading } = useQuery({
    queryKey: ['weight-categories'],
    queryFn: async () => {
      const response = await weightCategoryApi.getAll();
      return response.data;
    },
  });

  useEffect(() => {
    if (visible) {
      if (fighter) {
        form.setFieldsValue({
          ...fighter,
          birthDate: dayjs(fighter.birthDate),
          gradeId: fighter.grade?.id,
          competitorId: fighter.competitor?.id,
          weightCategoryId: fighter.weightCategory?.id,
        });
        setPhotoPreview(fighter.photoUrl);
        setAvatarInitial(fighter.firstName?.charAt(0) || 'P');
      } else {
        form.resetFields();
        setPhotoPreview(undefined);
        setAvatarInitial('P');
      }
    }
  }, [fighter, form, visible]);

  const handleSubmit = async () => {
    if (!visible) return;
    try {
      const values = await form.validateFields();
      const fighterData: Fighter = {
        ...values,
        id: fighter?.id || '',
        birthDate: values.birthDate.toDate(),
        photoUrl: photoPreview
      };
      onSave(fighterData);
    } catch (error) {
      message.error('Veuillez remplir tous les champs obligatoires');
    }
  };

  const handlePhotoChange = (info: any) => {
    if (info.file.status === 'uploading') {
      return;
    }
    if (info.file.status === 'done') {
      message.success(`${info.file.name} téléchargé avec succès`);
    }
  };

  const beforeUpload = (file: File) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
      message.error('Vous ne pouvez télécharger que des fichiers JPG/PNG!');
      return false;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('L\'image doit être inférieure à 2MB!');
      return false;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPhotoPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    return false;
  };

  const isLoading = gradesLoading || competitorsLoading || weightCategoriesLoading;

  return (
    <Modal
      title={fighter ? 'Modifier un joueur' : 'Ajouter un nouveau joueur'}
      open={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      width={800}
      okText="Sauvegarder"
      cancelText="Annuler"
      confirmLoading={isLoading}
    >
      {visible && (
        <Form key={visible ? 'open' : 'closed'} form={form} layout="vertical" size="large">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
          <div style={{ marginRight: 24 }}>
            <Avatar
              size={120}
              src={photoPreview}
              style={{ backgroundColor: '#1890ff', fontSize: '24px' }}
            >
              {avatarInitial}
            </Avatar>
          </div>
          <Upload
            showUploadList={false}
            beforeUpload={beforeUpload}
            onChange={handlePhotoChange}
          >
            <button type="button" style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
              <UploadOutlined style={{ fontSize: '16px', marginRight: 8 }} />
              Télécharger une photo
            </button>
          </Upload>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Form.Item
            name="firstName"
            label="Prénom"
            rules={[{ required: true, message: 'Le prénom est obligatoire' }]}
          >
            <Input 
              placeholder="Prénom" 
              onChange={(e) => setAvatarInitial(e.target.value?.charAt(0) || 'P')}
            />
          </Form.Item>

          <Form.Item
            name="lastName"
            label="Nom"
            rules={[{ required: true, message: 'Le nom est obligatoire' }]}
          >
            <Input placeholder="Nom" />
          </Form.Item>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Form.Item
            name="birthDate"
            label="Date de naissance"
            rules={[{ required: true, message: 'La date de naissance est obligatoire' }]}
          >
            <DatePicker style={{ width: '100%' }} placeholder="Sélectionnez une date" />
          </Form.Item>

          <Form.Item
            name="gender"
            label="Sexe"
            rules={[{ required: true, message: 'Le sexe est obligatoire' }]}
          >
            <Select placeholder="Sélectionnez le sexe">
              <Option value={Gender.MALE}>masculin</Option>
              <Option value={Gender.FEMALE}>féminin</Option>
            </Select>
          </Form.Item>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Form.Item
            name="gradeId"
            label="Grade ou niveau"
            rules={[{ required: true, message: 'Le grade est obligatoire' }]}
          >
            <Select placeholder="Sélectionnez un grade" loading={gradesLoading}>
              {grades.map(grade => (
                <Option key={grade.id} value={grade.id}>{grade.name}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="competitorId"
            label="Compétiteur"
            rules={[{ required: true, message: 'Le type de compétiteur est obligatoire' }]}
          >
            <Select placeholder="Sélectionnez le type" loading={competitorsLoading}>
              {competitors.map(competitor => (
                <Option key={competitor.id} value={competitor.id}>{competitor.name}</Option>
              ))}
            </Select>
          </Form.Item>
        </div>

        <Form.Item
          name="weightCategoryId"
          label="Catégorie de poids"
          rules={[{ required: true, message: 'La catégorie de poids est obligatoire' }]}
        >
          <Select placeholder="Sélectionnez une catégorie" loading={weightCategoriesLoading}>
            {weightCategories.map(category => (
              <Option key={category.id} value={category.id}>{category.name}</Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="palmares"
          label="Palmarès (lien vers le site du fighter)"
        >
          <Input placeholder="URL du palmarès" />
        </Form.Item>

        <Form.Item
          name="documentsUpToDate"
          label="Documents à jour (licence)"
          valuePropName="checked"
        >
          <Switch checkedChildren="Oui" unCheckedChildren="Non" />
        </Form.Item>

        {isLoading && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <Spin /> <span style={{ marginLeft: 8 }}>Chargement des données...</span>
          </div>
        )}
        </Form>
      )}
    </Modal>
  );
};

export default FighterModal;
