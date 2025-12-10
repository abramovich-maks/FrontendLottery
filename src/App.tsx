import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import { GlobalStyles } from './components/GlobalStyles';
import { PageWrapper } from './components/PageWrapper/PageWrapper';
import { AuthProvider } from './composables/AuthContext';
import { useDarkMode } from './composables/useDarkMode';
import { CheckResultsPage } from './pages/CheckResultsPage/CheckResultsPage';
import { HomePage } from './pages/HomePage/HomePage';
import { LoginPage } from './pages/LoginPage/LoginPage';
import { PlayPage } from './pages/PlayPage/PlayPage';
import { RegisterPage } from './pages/RegisterPage/RegisterPage';
import { ResultsPage } from './pages/ResultsPage/ResultsPage';
import { TicketPage } from './pages/TicketPage/TicketPage';
import { TicketsPage } from './pages/TicketsPage/TicketsPage';
import { darkTheme, lightTheme } from './Theme';

const App: React.FC = () => {
  const [theme, toggleTheme] = useDarkMode();
  const themeMode = theme === 'light' ? lightTheme : darkTheme;

  return (
    <Router>
      <ThemeProvider theme={themeMode}>
        <AuthProvider>
          <GlobalStyles />
          <PageWrapper theme={theme} toggleTheme={toggleTheme}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/play" element={<PlayPage />} />
              <Route path="/ticket" element={<TicketPage />} />
              <Route path="/checkResults" element={<CheckResultsPage />} />
              <Route path="/checkResults/results" element={<ResultsPage />} />
              <Route path="/tickets" element={<TicketsPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/*" element={<div>404</div>} />
            </Routes>
          </PageWrapper>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
