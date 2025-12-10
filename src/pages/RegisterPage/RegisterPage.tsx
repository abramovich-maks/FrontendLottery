import { t } from 'i18next';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Card } from '../../components/Card';
import { PageHeader } from '../../components/PageHeader';
import { useApi } from '../../composables/useApi';
import {
  Button,
  ButtonsContainer,
  Container,
  ErrorText,
  Form,
  Input,
  RegistrationSuccessMessage,
} from './RegisterPage.styles';

export const RegisterPage: React.FC = () => {
  const { register, registerResult } = useApi();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setIsRegistered] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
  };

  const onSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);

    if (password.length < 5 || password.length > 25) {
      setErrorMessage(t('passwordLengthMessage'));
      return;
    }

    setSubmitting(true);
    try {
      await register(email.trim(), password);
      setIsRegistered(true);
      setTimeout(() => navigate('/login'), 10000);
    } catch (error: any) {
      setErrorMessage(error.response?.data?.message || t('errorMessage'));
      setIsRegistered(false);
    } finally {
      setSubmitting(false);
    }
  };

  const isDisabled = submitting || !email.trim() || !password.trim();

  return (
    <>
      <PageHeader>
        <h2>{t('register')}</h2>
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
                {submitting ? t('loading') : t('register')}
              </Button>
            </ButtonsContainer>
          </Form>
          {errorMessage && <ErrorText>{errorMessage}</ErrorText>}
          {successMessage && (
            <RegistrationSuccessMessage>
              {t('registerSuccess')}
            </RegistrationSuccessMessage>
          )}
        </Container>
      </Card>
    </>
  );
};
