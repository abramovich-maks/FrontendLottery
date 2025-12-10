import React, { ReactNode } from 'react';

import { Footer } from '../Footer/Footer';
import { Navbar } from '../Navbar/Navbar';
import { HeroImage } from './PageWrapper.styles';
import { ContentWrapper, InsideWrapper, Wrapper } from './PageWrapper.styles';

interface Props {
  children: ReactNode;
  toggleTheme: any;
  theme: any;
}

export const PageWrapper = ({ children, toggleTheme, theme }: Props) => {
  return (
    <Wrapper>
      <InsideWrapper>
        <Navbar toggleTheme={toggleTheme} theme={theme} />
        <ContentWrapper>{children}</ContentWrapper>
        <HeroImage>
          <img src="/Coins.webp" alt="coins" />
        </HeroImage>
      </InsideWrapper>
      <Footer />
    </Wrapper>
  );
};
