import styled from 'styled-components';

export const ContentWrapper = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 0;
`;

export const InsideWrapper = styled.div`
  flex: 1;
  width: 100%;
  max-width: 1024px;
  @media (min-width: 1440px) {
    max-width: 1440px;
  }
`;

export const HeroImage = styled.div`
  position: fixed;
  left: 25px;
  bottom: 30px;
  width: 100%;
  height: 140vh;
  z-index: 0;
  pointer-events: none;
  display: none;
  @media (min-width: 1024px) {
    display: block;
  }
  img {
    width: 70%;
    height: 100%;
    object-fit: contain;
    object-position: left bottom;
    display: block;
    pointer-events: none;
  }
`;

export const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 0;
`;
