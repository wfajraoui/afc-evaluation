import { useState } from 'react';
import { Button, Card, Form, Input, message, Typography } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { authApi, setAuthToken } from '@/services/api';

const { Title, Text } = Typography;

const AuthPage = () => {
  const [loading, setLoading] = useState(false);
  const token = new URLSearchParams(useLocation().hash.slice(1)).get('invite');
  const activeKey = token ? 'register' : 'login';
  const navigate = useNavigate();

  const handleAuth = async (values: { email: string; password: string }) => {
    setLoading(true);
    try {
      const apiCall =
        token ? authApi.register({ ...values, token }) : authApi.login(values);

      const { data } = await apiCall;
      setAuthToken(data.accessToken);
      message.success(
        activeKey === 'login'
          ? 'Connexion réussie'
          : 'Inscription réussie, vous êtes connecté',
      );
      navigate('/', { replace: true });
    } catch (error: any) {
      const errMsg =
        error?.response?.data?.message ||
        error?.message ||
        'Une erreur est survenue';
      message.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '48px 16px' }}>
      <Card style={{ maxWidth: 400, width: '100%' }}>
        <Title level={3} style={{ textAlign: 'center', marginBottom: 8 }}>
          AFC Evaluation
        </Title>
        <Text style={{ display: 'block', textAlign: 'center', marginBottom: 24 }}>
          {token ? 'Saisissez l’adresse invitée et choisissez votre mot de passe.' : 'Inscription sur invitation uniquement.'}
        </Text>
        <Form layout="vertical" onFinish={handleAuth}>
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: 'Veuillez saisir votre email' }]}
          >
            <Input type="email" placeholder="email@example.com" />
          </Form.Item>
          <Form.Item
            label="Mot de passe"
            name="password"
            rules={[{ required: true, message: 'Veuillez saisir votre mot de passe' }, { min: 8, message: '8 caractères minimum' }]}
          >
            <Input.Password placeholder="••••••••" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            {activeKey === 'login' ? 'Se connecter' : "S'inscrire"}
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default AuthPage;
