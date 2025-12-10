import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';

import { useApi } from '../../composables/useApi';
import { ResponseDto, TicketListByUser } from '../../models/models';
import { Table, TableWrapper, Td, Th, Tr } from './TicketsTable.styles';

interface Props {
  tickets: TicketListByUser[];
}

export const TicketsTable: React.FC<Props> = ({ tickets }) => {
  const { responseDto, message } = useApi().lotteryResults;
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  useEffect(() => {
    if (copiedHash) {
      const timer = setTimeout(() => setCopiedHash(null), 1000);
      return () => clearTimeout(timer);
    }
  }, [copiedHash]);

  return (
    <TableWrapper>
      <div>
        <p>{t('copyTicketMessage')}</p>
      </div>

      <Table>
        <thead>
          <Tr>
            <Th>#</Th>
            <Th>Hash</Th>
            <Th>Numbers</Th>
            <Th>Draw Date</Th>
            <Th>Result</Th>
          </Tr>
        </thead>

        <tbody>
          {tickets.map((ticket, index) => {
            const ticketResult: ResponseDto | undefined =
              responseDto?.hash === ticket.hash ? responseDto : undefined;

            const resultText =
              !message || message === 'Result not announced yet'
                ? '-'
                : ticketResult
                ? ticketResult.resultCategory
                : '-';

            return (
              <Tr key={ticket.hash}>
                <Td>{index + 1}</Td>

                <Td>
                  <CopyToClipboard
                    text={ticket.hash}
                    onCopy={() => setCopiedHash(ticket.hash)}
                  >
                    <span style={{ cursor: 'pointer' }}>{ticket.hash}</span>
                  </CopyToClipboard>

                  {copiedHash === ticket.hash && (
                    <div style={{ fontSize: '12px', color: 'green' }}>
                      {t('copiedMessage')}
                    </div>
                  )}
                </Td>

                <Td>{ticket.numbers.join(', ')}</Td>
                <Td>{new Date(ticket.drawDate).toLocaleString()}</Td>
                <Td>{resultText}</Td>
              </Tr>
            );
          })}
        </tbody>
      </Table>
    </TableWrapper>
  );
};
