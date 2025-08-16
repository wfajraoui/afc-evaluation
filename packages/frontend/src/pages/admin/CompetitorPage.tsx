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
import { Competitor } from '@afc-evaluation/shared';
import { competitorApi } from '@/services/api';

const { Title } = Typography;

const CompetitorPage = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCompetitor, setEditingCompetitor] = useState<Competitor | undefined>();
  const queryClient = useQueryClient();

  // Fetch competitors using TanStack Query
  const { data: competitors = [], isLoading, error } = useQuery({
    queryKey: ['competitors'],
    queryFn: async () => {
      const response = await competitorApi.getAll();
      return response.data;
    },
  });

  // Mutation for creating/updating competitors
  const saveCompetitorMutation = useMutation({
    mutationFn: async (data: { name: string }) => {
      if (editingCompetitor) {
        return competitorApi.update(editingCompetitor.id, data);
      } else {
        return competitorApi.create(data);
      }
    },
    onSuccess: () => {
      message.success('Compétiteur sauvegardé avec succès');
      setIsModalVisible(false);
      setEditingCompetitor(undefined);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['competitors'] });
    },
    onError: () => {
      message.error('Erreur lors de la sauvegarde du compétiteur');
    },
  });

  // Mutation for deleting competitors
  const deleteCompetitorMutation = useMutation({
    mutationFn: (id: string) => competitorApi.delete(id),
    onSuccess: () => {
      message.success('Compétiteur supprimé avec succès');
      queryClient.invalidateQueries({ queryKey: ['competitors'] });
    },
    onError: () => {
      message.error('Erreur lors de la suppression du compétiteur');
    },
  });

  if (error) {
    message.error('Erreur lors du chargement des compétiteurs');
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
      render: (_: any, record: Competitor) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Modifier
          </Button>
          <Popconfirm
            title="Êtes-vous sûr de vouloir supprimer ce compétiteur?"
            onConfirm={() => handleDelete(record.id)}
            okText="Oui"
            cancelText="Non"
          >
            <Button
              icon={<DeleteOutlined />}
              danger
              loading={deleteCompetitorMutation.isPending}
            >
              Supprimer
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleAdd = () => {
    setEditingCompetitor(undefined);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (competitor: Competitor) => {
    setEditingCompetitor(competitor);
    form.setFieldsValue({ name: competitor.name });
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    deleteCompetitorMutation.mutate(id);
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    setEditingCompetitor(undefined);
    form.resetFields();
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      await saveCompetitorMutation.mutateAsync(values);
    } catch (error) {
      message.error('Veuillez remplir tous les champs obligatoires');
    }
  };


  if (isLoading) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <p>Chargement des compétiteurs...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={2} style={{ margin: 0 }}>Gestion des Compétiteurs</Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            Ajouter un compétiteur
          </Button>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={competitors}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingCompetitor ? 'Modifier le compétiteur' : 'Ajouter un nouveau compétiteur'}
        open={isModalVisible}
        onOk={handleSave}
        onCancel={handleModalClose}
        okText="Sauvegarder"
        cancelText="Annuler"
        confirmLoading={saveCompetitorMutation.isPending}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Nom du compétiteur"
            rules={[{ required: true, message: 'Le nom du compétiteur est obligatoire' }]}
          >
            <Input placeholder="Nom du compétiteur" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CompetitorPage;