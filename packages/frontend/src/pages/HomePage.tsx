import { useProfile } from '@/components/Session';
import { useState, useCallback, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import debounce from 'lodash.debounce';
import { useQuery } from '@tanstack/react-query';
import {
  Table,
  Button,
  Space,
  Typography,
  Tag,
  Avatar,
  Pagination,
  message,
  Spin,
  Input,
} from 'antd';
import { PlusOutlined, EyeOutlined, EditOutlined, SearchOutlined } from '@ant-design/icons';
import { Fighter } from '@afc-evaluation/shared';
import FighterModal from '@/components/FighterModal';
import { fighterApi } from '@/services/api';
import dayjs from 'dayjs';

const { Title } = Typography;

const HomePage = () => {
  const canEdit = useProfile().role !== "member";
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingFighter, setEditingFighter] = useState<Fighter | undefined>();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [inputValue, setInputValue] = useState('');

  const searchKeyword = searchParams.get('search') || '';

  useEffect(() => {
    setInputValue(searchKeyword);
  }, [searchKeyword]);

  const debouncedSearch = useCallback(
    debounce((keyword: string) => {
      const newSearchParams = new URLSearchParams(searchParams);
      if (keyword.trim()) {
        newSearchParams.set('search', keyword.trim());
      } else {
        newSearchParams.delete('search');
      }
      setSearchParams(newSearchParams);
      setCurrentPage(1); // Reset to first page when searching
    }, 800),
    [searchParams, setSearchParams]
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const { data: paginatedData, isLoading, error, refetch } = useQuery({
    queryKey: ['fighters', searchKeyword, currentPage, pageSize],
    queryFn: async () => {
      const response = await fighterApi.getAll({
        search: searchKeyword || undefined,
        page: currentPage,
        limit: pageSize,
      });
      return response.data;
    },
  });

  const fighters = paginatedData?.data || [];
  const total = paginatedData?.total || 0;

  if (error) {
    message.error('Erreur lors du chargement des fighters');
  }

  const columns = [
    {
      title: 'Nom Prénom',
      dataIndex: 'name',
      key: 'name',
      render: (_: any, record: Fighter) => (
        <Space>
          <Avatar
            size={40}
            src={record.photoUrl}
            style={{ backgroundColor: '#1890ff' }}
          >
            {record.firstName.charAt(0) + record.lastName.charAt(0)}
          </Avatar>
          <span>{`${record.firstName} ${record.lastName}`}</span>
        </Space>
      ),
    },
    {
      title: 'Date de naissance/Age',
      dataIndex: 'birthDate',
      key: 'birthDate',
      render: (date: Date) => dayjs(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Sexe',
      dataIndex: 'gender',
      key: 'gender',
      render: (gender: string) => (
        <Tag color={gender === 'masculin' ? 'blue' : 'pink'}>
          {gender.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Grade ou niveau',
      dataIndex: 'grade',
      key: 'grade',
      render: (grade: any) => grade?.name || '-',
    },
    {
      title: 'Compétiteur',
      dataIndex: 'competitor',
      key: 'competitor',
      render: (competitor: any) => (
        <Tag color={competitor?.name === 'Pro' ? 'purple' : 'green'}>
          {competitor?.name || '-'}
        </Tag>
      ),
    },
    {
      title: 'Catégorie de poids',
      dataIndex: 'weightCategory',
      key: 'weightCategory',
      render: (weightCategory: any) => weightCategory?.name || '-',
    },
    {
      title: 'Palmares',
      dataIndex: 'palmares',
      key: 'palmares',
      render: (palmares: string) => (
        palmares ? (
          <a href={palmares} target="_blank" rel="noopener noreferrer">
            consulte
          </a>
        ) : '-'
      ),
    },
    {
      title: 'Documents à jour',
      dataIndex: 'documentsUpToDate',
      key: 'documentsUpToDate',
      render: (upToDate: boolean) => (
        <Tag color={upToDate ? 'green' : 'red'}>
          {upToDate ? 'oui' : 'non'}
        </Tag>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_: any, record: Fighter) => (
        <Space>
          <Button
            type="primary"
            icon={<EyeOutlined />}
            size="small"
            onClick={() => navigate(`/evaluation/${record.id}`)}
          >
            {canEdit ? "Évaluer" : "Consulter"}
          </Button>
          {canEdit && <Button
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEdit(record)}
          >
            Modifier
          </Button>}
        </Space>
      ),
    },
  ];

  const handleAdd = () => {
    setEditingFighter(undefined);
    setIsModalVisible(true);
  };

  const handleEdit = (fighter: Fighter) => {
    setEditingFighter(fighter);
    setIsModalVisible(true);
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    setEditingFighter(undefined);
  };

  const handleSave = async (fighter: Fighter) => {
    try {
      const formData = new FormData();

      Object.keys(fighter).forEach(key => {
        if (key !== 'id' && key !== 'photoUrl' && fighter[key as keyof Fighter] !== undefined) {
          const value = fighter[key as keyof Fighter];
          if (value instanceof Date) {
            formData.append(key, value.toISOString());
          } else {
            formData.append(key, String(value));
          }
        }
      });

      if (fighter.photoUrl && fighter.photoUrl.startsWith('data:')) {
        const base64Data = fighter.photoUrl.split(',')[1];
        const mimeType = fighter.photoUrl.split(';')[0].split(':')[1];
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const file = new File([byteArray], `photo.${mimeType.split('/')[1]}`, { type: mimeType });
        formData.append('photo', file);
      }

      if (editingFighter) {
        await fighterApi.update(editingFighter.id, formData);
        message.success('Fighter modifié avec succès');
      } else {
        await fighterApi.create(formData);
        message.success('Fighter créé avec succès');
      }

      setIsModalVisible(false);
      setEditingFighter(undefined);
      refetch();
    } catch (error) {
      message.error('Erreur lors de la sauvegarde du fighter');
      console.error('Save error:', error);
    }
  };


  if (isLoading) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <p>Chargement des fighters...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={2} style={{ margin: 0 }}>Liste des candidats</Title>
          {canEdit && <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            Ajouter un joueur
          </Button>}
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Rechercher par nom, prénom, grade, compétiteur, poids ou palmarès..."
          allowClear
          enterButton="Rechercher"
          size="large"
          prefix={<SearchOutlined />}
          value={inputValue}
          onChange={(e) => {
            const value = e.target.value;
            setInputValue(value); // Update input immediately
            debouncedSearch(value); // Debounce URL update
          }}
          onSearch={(value) => {
            setInputValue(value);
            debouncedSearch(value);
          }}
          style={{ maxWidth: 600 }}
        />
      </div>

      <Table
        columns={columns}
        dataSource={fighters}
        rowKey="id"
        pagination={false}
        scroll={{ x: 1200 }}
      />

      <div style={{ marginTop: 16, textAlign: 'right' }}>
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={total}
          showSizeChanger
          showQuickJumper
          showTotal={(total, range) =>
            `${range[0]}-${range[1]} sur ${total} items`
          }
          onChange={(page, size) => {
            setCurrentPage(page);
            if (size !== pageSize) {
              setPageSize(size || 10);
              setCurrentPage(1); // Reset to first page when changing page size
            }
          }}
        />
      </div>

      <FighterModal
        visible={isModalVisible}
        fighter={editingFighter}
        onSave={handleSave}
        onCancel={handleModalClose}
      />
    </div>
  );
};

export default HomePage;
