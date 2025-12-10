import { t } from 'i18next';
import React, { useEffect } from 'react';

import { Card } from '../../components/Card';
import { GoToLink } from '../../components/GoToLink';
import { TicketsTable } from '../../components/TicketsTable/TicketsTable';
import { useApi } from '../../composables/useApi';
import { LinksContainer, ResultsContainer } from './TicketsPage.styles';

export const TicketsPage = () => {
  const { allTickets, getAllTickets } = useApi();

  useEffect(() => {
    getAllTickets();
  }, []);
  if (!allTickets || allTickets.length === 0) return <p>{t('noTicketsMessage')}</p>;

  return (
    <>
      <Card>
        <ResultsContainer>
          <TicketsTable tickets={allTickets} />
        </ResultsContainer>
      </Card>

      <LinksContainer>
        <GoToLink to="/checkResults" isbacklink="true">
          <span>{'<'}</span> {t('checkResultsMessage')}
        </GoToLink>
      </LinksContainer>
    </>
  );
};
