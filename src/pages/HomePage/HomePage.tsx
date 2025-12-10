import { useTranslation } from 'react-i18next';

import { GoToLink } from '../../components/GoToLink';
import {
  DescriptionSection,
  HeroBanner,
  HeroContent,
  PlayLinkContainer,
} from './HomePage.styles';

export const HomePage = () => {
  const { t } = useTranslation();

  return (
    <>
      <HeroBanner>
        <HeroContent>
          <h1>
            <span>{t('lotteryMessage')}</span> <br />
            {t('takePartMessage')} <span>{t('goodMessage')}</span>
          </h1>
        </HeroContent>
      </HeroBanner>

      <PlayLinkContainer>
        <GoToLink to="/play">
          {t('playMessage')} <span>{'>'}</span>
        </GoToLink>
      </PlayLinkContainer>

      <DescriptionSection>
        <h2>{t('howToPlayMessage')}</h2>
        <p>{t('thisIsSimpleMessage')}</p>
        <ol>
          <li>{t('step1Message')}</li>
          <li>{t('step2Message')}</li>
          <li>{t('step3Message')}</li>
          <li>{t('step4Message')}</li>
        </ol>
        <h2>{t('rewardsMessage')}</h2>
        <p>{t('rewardsDescriptionMessage')}</p>
      </DescriptionSection>
    </>
  );
};
