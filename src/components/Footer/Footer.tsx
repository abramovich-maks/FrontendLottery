import { FooterLink, FooterSpan, FooterWrapper } from './Footer.styles';

export const Footer = () => {
  return (
    <FooterWrapper>
      <FooterSpan>Made as part of the Junior Java Ready course</FooterSpan>
      <FooterLink href="https://javaready.pl" target="_blank" rel="noopener noreferrer">
        JavaReady course
      </FooterLink>
    </FooterWrapper>
  );
};
