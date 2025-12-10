import styled from 'styled-components';

export const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 8px;
  overflow: hidden;
  background: var(--card-bg);
  z-index: 1;
`;

export const Th = styled.th`
  padding: 12px;
  text-align: left;
  border-bottom: 2px solid var(--border);
  background: var(--table-header-bg);
  font-weight: 600;
`;

export const Td = styled.td`
  padding: 10px;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
`;

export const Tr = styled.tr`
  background: var(--row-bg);

  &:hover {
    background: var(--row-hover-bg);
  }
`;
