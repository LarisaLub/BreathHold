import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './index.css';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import HeaderMenu from './components/HeaderMenu';
import Footer from './components/Footer';
import Figure from './components/Figure';
import DescriptionPage from './Pages/DescriptionPage';
import InfoPage from './Pages/InfoPage';
import { StyledApp } from './StyledApp';
import { StyledPage } from './components/StyledPage/StyledPage';

const AppRoutes = () => {
  const { t } = useLanguage();

  return (
    <StyledApp>
      <HeaderMenu />
      <StyledPage>
        <Routes>
          <Route path="/" element={<Figure />} />
          <Route path="/description" element={<DescriptionPage />} />
          <Route
            path="/about"
            element={<InfoPage title={t.aboutPage.title} body={t.aboutPage.body} />}
          />
          <Route
            path="/contacts"
            element={<InfoPage title={t.contactsPage.title} body={t.contactsPage.body} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </StyledPage>
      <Footer />
    </StyledApp>
  );
};

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
