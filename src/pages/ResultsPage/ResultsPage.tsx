import { t } from 'i18next';
import React from 'react';

import { Card } from '../../components/Card';
import { GoToLink } from '../../components/GoToLink';
import { useApi } from '../../composables/useApi';
import { LinksContainer, ResultsContainer } from './ResultsPage.styles';

export const ResultsPage = () => {
  const {
    responseDto: { matches, userNumbers, winningNumbers, matchedNumbers },
  } = useApi().lotteryResults;
  const {
    lotteryResults: { message },
  } = useApi();

  const convertArray = (arr: number[]) => {
    if (!arr) return;
    else return arr.join(', ');
  };
  const getResultCategory = (matches: number): string => {
    switch (matches) {
      case 6:
        return 'jackpot';
      case 5:
        return 'fiveMatch';
      case 4:
        return 'fourMatch';
      case 3:
        return 'threeMatch';
      case 2:
        return 'twoMatch';
      case 1:
        return 'oneMatch';
      default:
        return 'noMatch';
    }
  };
  return (
    <>
      <Card>
        {message === null || message === 'Result not announced yet' ? (
          <div>{t('goBackAndDrawMessage')}</div>
        ) : (
          <ResultsContainer>
            {matches < 1 ? (
              <>
                <h2>{t('noWinMessage')}</h2>
                <ul>
                  <li>{t(getResultCategory(matches))}</li>
                </ul>
              </>
            ) : (
              <>
                <h2>{t('youWinMessage')}</h2>
                <p>{t('thanksToYouMessage')}</p>
                {t(getResultCategory(matches))}
                <ul>
                  <li>
                    {t('winningNumbersMessage')} {convertArray(winningNumbers)}
                  </li>
                  <li>
                    {t('yourNumbersMessage')} {convertArray(userNumbers)}
                  </li>
                  <li>
                    {t('matchedNumbersMessage')} {convertArray(matchedNumbers)}
                  </li>
                </ul>
              </>
            )}
          </ResultsContainer>
        )}
      </Card>
      <LinksContainer>
        <GoToLink to="/checkResults" isbacklink="true">
          <span>{'<'}</span> {t('checkResultsMessage')}
        </GoToLink>
      </LinksContainer>
    </>
  );
};
