import { isAxiosError } from 'axios';
import { useState } from 'react';
import { Button, Card, Form, Input, message, Typography } from 'antd';
import { useLocation } from 'react-router-dom';
import { authApi, setAuthToken } from '@/services/api';

const { Title, Text } = Typography;

const AuthPage = () => {
  const [loading, setLoading] = useState(false);
  const token = new URLSearchParams(useLocation().hash.slice(1)).get('invite');
  const activeKey = token ? 'register' : 'login';

  const handleAuth = async (values: { email: string; password: string }) => {
    setLoading(true);
    try {
      const apiCall = token ? authApi.register({ ...values, token }) : authApi.login(values);

      const { data } = await apiCall;
      setAuthToken(data.accessToken);
      message.success(
        activeKey === 'login' ? 'Connexion réussie' : 'Inscription réussie, vous êtes connecté',
      );
      window.location.replace('/');
    } catch (error) {
      const status = isAxiosError(error) ? error.response?.status : undefined;
      message.error(
        status === 401
          ? 'Adresse ou mot de passe incorrect.'
          : status === 403
            ? 'Invitation invalide ou expirée. Vérifiez votre adresse e-mail.'
            : 'Connexion impossible. Réessayez.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin">
      <Card style={{ maxWidth: 400, width: '100%' }}>
        <Title level={3} style={{ textAlign: 'center', marginBottom: 8 }}>
          AFC Pulse
        </Title>
        <Text style={{ display: 'block', textAlign: 'center', marginBottom: 24 }}>
          {token
            ? 'Saisissez l’adresse invitée et choisissez votre mot de passe.'
            : 'Inscription sur invitation uniquement.'}
        </Text>
        <Form layout="vertical" onFinish={handleAuth}>
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: 'Veuillez saisir votre email' }]}
          >
            <Input autoComplete="username" type="email" placeholder="email@example.com" />
          </Form.Item>
          <Form.Item
            label="Mot de passe"
            name="password"
            rules={[
              { required: true, message: 'Veuillez saisir votre mot de passe' },
              { min: 8, message: '8 caractères minimum' },
            ]}
          >
            <Input.Password
              autoComplete={token ? 'new-password' : 'current-password'}
              placeholder="••••••••"
            />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            {activeKey === 'login' ? 'Se connecter' : "S'inscrire"}
          </Button>
        </Form>
        {token && <a href="/auth">Déjà inscrit ? Se connecter</a>}
      </Card>
    </div>
  );
};

export default AuthPage;
