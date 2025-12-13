import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { ErrorMessage } from '../../components/ErrorMessage';
import { PageHeader } from '../../components/PageHeader';
import { useAuth } from '../../composables/AuthContext';
import { useApi } from '../../composables/useApi';
import { ButtonsContainer, Container, Input } from './PlayPage.styles';

const NUMBER_OF_INPUTS = 6;
const MIN_VALUE = 1;
const MAX_VALUE = 99;
const getRandomBetweenMinMax = () => Math.floor(Math.random() * MAX_VALUE) + 1;

export const PlayPage = () => {
  const [inputs, setInputs] = useState<string[]>(Array(NUMBER_OF_INPUTS).fill(''));
  const { sendNumbers, postRequestError } = useApi();
  const { isLoggedIn, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, loading, navigate]);

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const updatedInputs = [...inputs];
    updatedInputs[index] = event.target.value;

    if (updatedInputs[index].length > 2) {
      updatedInputs[index] = updatedInputs[index].slice(0, 2);
    }
    if (updatedInputs[index].charAt(0) === '0') {
      updatedInputs[index] = updatedInputs[index].slice(1);
    }

    setInputs(updatedInputs);
  };

  const inputValidation = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (['-', '.', ',', '+'].includes(event.key)) {
      event.preventDefault();
    }
  };

  const fillRandom = () => {
    const uniqueRandomNumbers = new Set();
    while (uniqueRandomNumbers.size < NUMBER_OF_INPUTS) {
      const randomNumber = getRandomBetweenMinMax();
      uniqueRandomNumbers.add(randomNumber);
    }
    setInputs(Array.from(uniqueRandomNumbers).map(String));
  };

  if (!isLoggedIn) return null;

  return (
    <>
      <PageHeader>
        <h2>{t('playTheLotteryMessage')}</h2>
        <p>{t('enterNumbersMessage')}</p>
      </PageHeader>
      <Card>
        <Container>
          <div>
            {inputs.map((input, index) => (
              <Input
                key={index}
                type="number"
                value={input}
                onChange={(event) => handleInputChange(event, index)}
                onKeyDown={inputValidation}
                required
                min={1}
                max={99}
              />
            ))}
          </div>
          <ButtonsContainer>
            <Button type="button" onClick={fillRandom}>
              {t('randomMessage')}
            </Button>
            <Button type="submit" onClick={() => sendNumbers({ inputNumbers: inputs })}>
              {t('submitMessage')}
            </Button>
          </ButtonsContainer>
          <ErrorMessage>{postRequestError ? t('errorMessage') : ''}</ErrorMessage>
        </Container>
      </Card>
    </>
  );
};
