import { t } from 'i18next';
import React, { useEffect, useState } from 'react';

import { useAuth } from '../../composables/AuthContext';
import { ThemeToggler } from '../ThemeToggler/ThemeToggler';
import {
  Header,
  Logo,
  LogoContainer,
  Nav,
  NavWrapper,
  StyledLink,
} from './Navbar.styles';

export const Navbar = ({ toggleTheme, theme }: any) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isLoggedIn, loading } = useAuth();

  useEffect(() => {
    const headerScrollAnimation = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener('scroll', headerScrollAnimation);
    return () => window.removeEventListener('scroll', headerScrollAnimation);
  }, []);

  if (loading) return null;

  return (
    <Header isScrolled={isScrolled}>
      <LogoContainer>
        <Logo>{t('logoMessage')}</Logo>
        <ThemeToggler toggleTheme={toggleTheme} theme={theme} />
      </LogoContainer>
      <NavWrapper>
        <Nav>
          {!isLoggedIn ? (
            <>
              <StyledLink to="/">{t('homeMessage')}</StyledLink>
              <StyledLink to="/register">{t('registerMessage')}</StyledLink>
              <StyledLink to="/login">{t('loginMessage')}</StyledLink>
            </>
          ) : (
            <>
              <StyledLink to="/">{t('homeMessage')}</StyledLink>
              <StyledLink to="/play">{t('playMessage')}</StyledLink>
              <StyledLink to="/checkResults">{t('resultsMessage')}</StyledLink>
              <StyledLink to="/tickets">{t('ticketsMessage')}</StyledLink>
            </>
          )}
        </Nav>
      </NavWrapper>
    </Header>
  );
};
