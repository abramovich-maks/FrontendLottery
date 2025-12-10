import { t } from 'i18next';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Card } from '../../components/Card';
import { PageHeader } from '../../components/PageHeader';
import { useAuth } from '../../composables/AuthContext';
import { useApi } from '../../composables/useApi';
import {
  Button,
  ButtonsContainer,
  Container,
  ErrorText,
  Form,
  Input,
  LoginSuccessMessage,
} from './LoginPage.styles';

export const LoginPage: React.FC = () => {
  const { login } = useApi();
  const { setIsLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
  };

  const onSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password.trim()) {
      setErrorMessage(t('fillAllFields'));
      return;
    }

    if (password.length < 5 || password.length > 25) {
      setErrorMessage(t('passwordLengthMessage'));
      return;
    }

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      setIsLoggedIn(true);
      setSuccessMessage(true);
      setTimeout(() => navigate('/play'), 1500);
    } catch (error: any) {
      const status = error.response?.status;
      if (status === 401) {
        setErrorMessage(t('invalidEmailOrPassword'));
      } else {
        setErrorMessage(error.response?.data?.message || t('errorMessage'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const isDisabled = submitting || !email.trim() || !password.trim();

  return (
    <>
      <PageHeader>
        <h2>{t('login')}</h2>
      </PageHeader>

      <Card>
        <Container>
          <Form onSubmit={onSubmit}>
            <label htmlFor="email">{t('email')}</label>
            <Input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="password">{t('password')}</label>
            <Input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={handleInputChange}
              required
            />

            <ButtonsContainer>
              <Button type="submit" disabled={isDisabled}>
                {submitting ? t('loading') : t('login')}
              </Button>
            </ButtonsContainer>
          </Form>
          {errorMessage && <ErrorText>{errorMessage}</ErrorText>}
          {successMessage && (
            <LoginSuccessMessage>{t('loginSuccess')}</LoginSuccessMessage>
          )}
        </Container>
      </Card>
    </>
  );
};
