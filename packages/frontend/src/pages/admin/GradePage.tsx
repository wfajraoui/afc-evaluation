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
import { Grade } from '@afc-evaluation/shared';
import { gradeApi } from '@/services/api';

const { Title } = Typography;

const GradePage = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingGrade, setEditingGrade] = useState<Grade | undefined>();
  const queryClient = useQueryClient();

  // Fetch grades using TanStack Query
  const { data: grades = [], isLoading, error } = useQuery({
    queryKey: ['grades'],
    queryFn: async () => {
      const response = await gradeApi.getAll();
      return response.data;
    },
  });

  // Mutation for creating/updating grades
  const saveGradeMutation = useMutation({
    mutationFn: async (data: { name: string }) => {
      if (editingGrade) {
        return gradeApi.update(editingGrade.id, data);
      } else {
        return gradeApi.create(data);
      }
    },
    onSuccess: () => {
      message.success('Grade sauvegardé avec succès');
      setIsModalVisible(false);
      setEditingGrade(undefined);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['grades'] });
    },
    onError: () => {
      message.error('Erreur lors de la sauvegarde du grade');
    },
  });

  // Mutation for deleting grades
  const deleteGradeMutation = useMutation({
    mutationFn: (id: string) => gradeApi.delete(id),
    onSuccess: () => {
      message.success('Grade supprimé avec succès');
      queryClient.invalidateQueries({ queryKey: ['grades'] });
    },
    onError: () => {
      message.error('Erreur lors de la suppression du grade');
    },
  });

  if (error) {
    message.error('Erreur lors du chargement des grades');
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
      render: (_: any, record: Grade) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Modifier
          </Button>
          <Popconfirm
            title="Êtes-vous sûr de vouloir supprimer ce grade?"
            onConfirm={() => handleDelete(record.id)}
            okText="Oui"
            cancelText="Non"
          >
            <Button
              icon={<DeleteOutlined />}
              danger
              loading={deleteGradeMutation.isPending}
            >
              Supprimer
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleAdd = () => {
    setEditingGrade(undefined);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (grade: Grade) => {
    setEditingGrade(grade);
    form.setFieldsValue({ name: grade.name });
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    deleteGradeMutation.mutate(id);
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    setEditingGrade(undefined);
    form.resetFields();
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      await saveGradeMutation.mutateAsync(values);
    } catch (error) {
      message.error('Veuillez remplir tous les champs obligatoires');
    }
  };


  if (isLoading) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <p>Chargement des grades...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={2} style={{ margin: 0 }}>Gestion des Grades</Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            Ajouter un grade
          </Button>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={grades}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingGrade ? 'Modifier le grade' : 'Ajouter un nouveau grade'}
        open={isModalVisible}
        onOk={handleSave}
        onCancel={handleModalClose}
        okText="Sauvegarder"
        cancelText="Annuler"
        confirmLoading={saveGradeMutation.isPending}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Nom du grade"
            rules={[{ required: true, message: 'Le nom du grade est obligatoire' }]}
          >
            <Input placeholder="Nom du grade" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default GradePage;