import React, { useState } from 'react';
import {
  NavBar,
  Header,
  MainContainer,
  BackButton,
  PageTitle,
  MainContent,
} from './App.styles';
import { Email } from './components/EmailList/EmailList.types';
import { SettingsState } from './components/EmailSettings/EmailSettings.types';
import EmailList from './components/EmailList/EmailList';
import EmailSettings from './components/EmailSettings/EmailSettings';
import { BackArrowIcon } from './assets/icons';
import { initialEmails } from './mock/mockEmails';
import { pageLables } from './constants';

const App: React.FC = () => {
  const [emails, setEmails] = useState<Email[]>(initialEmails);
  const [settings, setSettings] = useState<SettingsState>({
    primaryEmail: emails.find((e) => e.isPrimary)?.address || '',
    backupEmail: 'all',
    isPrivate: false,
  });

  const handleSettingsChange = (newSettings: Partial<SettingsState>) => {
    if (newSettings.primaryEmail) {
      setEmails((currentEmails) =>
        currentEmails.map((email) => ({
          ...email,
          isPrimary: email.address === newSettings.primaryEmail,
        }))
      );
    }

    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  return (
    <>
      <NavBar>
        <Header>
          <BackButton href="#" aria-label="Go back to previous page">
            <BackArrowIcon />
          </BackButton>
          <PageTitle>{pageLables.pageTitle}</PageTitle>
        </Header>
      </NavBar>
      <MainContainer>
        <MainContent>
          <EmailList emails={emails} />
          <EmailSettings
            emails={emails}
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        </MainContent>
      </MainContainer>
    </>
  );
};

export default App;
