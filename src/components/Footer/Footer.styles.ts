import styled from 'styled-components';

export const FooterWrapper = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  opacity: 0.9;
  border-top: 1px solid lightgrey;
  padding: 1rem 0;
  justify-content: center;
  width: 100%;
  max-width: 1024px;
  z-index: 3;
  @media (min-width: 768px) {
    z-index: unset;
  }
  @media (min-width: 1440px) {
    max-width: 1440px;
  font-size: 0.9rem;
  color: var(--text-secondary);
`;

export const FooterLink = styled.a`
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
`;

export const FooterSpan = styled.span`
  color: var(--primary);
  font-weight: 500;
`;
