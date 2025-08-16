import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Space,
  Typography,
  message,
  Popconfirm,
  Spin,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { WeightCategory } from '@afc-evaluation/shared';
import { weightCategoryApi } from '@/services/api';

const { Title } = Typography;

const WeightCategoryPage = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<WeightCategory | undefined>();
  const queryClient = useQueryClient();

  // Fetch weight categories using TanStack Query
  const { data: weightCategories = [], isLoading, error } = useQuery({
    queryKey: ['weight-categories'],
    queryFn: async () => {
      const response = await weightCategoryApi.getAll();
      return response.data;
    },
  });

  // Mutation for creating/updating weight categories
  const saveWeightCategoryMutation = useMutation({
    mutationFn: async (data: { name: string }) => {
      if (editingCategory) {
        return weightCategoryApi.update(editingCategory.id, data);
      } else {
        return weightCategoryApi.create(data);
      }
    },
    onSuccess: () => {
      message.success('Catégorie de poids sauvegardée avec succès');
      setIsModalVisible(false);
      setEditingCategory(undefined);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['weight-categories'] });
    },
    onError: () => {
      message.error('Erreur lors de la sauvegarde de la catégorie de poids');
    },
  });

  // Mutation for deleting weight categories
  const deleteWeightCategoryMutation = useMutation({
    mutationFn: (id: string) => weightCategoryApi.delete(id),
    onSuccess: () => {
      message.success('Catégorie de poids supprimée avec succès');
      queryClient.invalidateQueries({ queryKey: ['weight-categories'] });
    },
    onError: () => {
      message.error('Erreur lors de la suppression de la catégorie de poids');
    },
  });

  if (error) {
    message.error('Erreur lors du chargement des catégories de poids');
  }

  const columns = [
    {
      title: 'Nom',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Date de création',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: Date) => new Date(date).toLocaleDateString('fr-FR'),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: WeightCategory) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Modifier
          </Button>
          <Popconfirm
            title="Êtes-vous sûr de vouloir supprimer cette catégorie?"
            onConfirm={() => handleDelete(record.id)}
            okText="Oui"
            cancelText="Non"
          >
            <Button
              icon={<DeleteOutlined />}
              danger
              loading={deleteWeightCategoryMutation.isPending}
            >
              Supprimer
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleAdd = () => {
    setEditingCategory(undefined);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (category: WeightCategory) => {
    setEditingCategory(category);
    form.setFieldsValue({ name: category.name });
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    deleteWeightCategoryMutation.mutate(id);
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    setEditingCategory(undefined);
    form.resetFields();
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      await saveWeightCategoryMutation.mutateAsync(values);
    } catch (error) {
      message.error('Veuillez remplir tous les champs obligatoires');
    }
  };


  if (isLoading) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <p>Chargement des catégories de poids...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={2} style={{ margin: 0 }}>Gestion des Catégories de Poids</Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            Ajouter une catégorie
          </Button>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={weightCategories}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingCategory ? 'Modifier la catégorie' : 'Ajouter une nouvelle catégorie'}
        open={isModalVisible}
        onOk={handleSave}
        onCancel={handleModalClose}
        okText="Sauvegarder"
        cancelText="Annuler"
        confirmLoading={saveWeightCategoryMutation.isPending}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Nom de la catégorie"
            rules={[{ required: true, message: 'Le nom de la catégorie est obligatoire' }]}
          >
            <Input placeholder="Nom de la catégorie" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default WeightCategoryPage;