import { Email } from '../EmailList/EmailList.types';

export interface SettingsState {
  primaryEmail: string;
  backupEmail: string;
  isPrivate: boolean;
}

export interface EmailSettingsProps {
  emails: Email[];
  settings: SettingsState;
  onSettingsChange: (newSettings: Partial<SettingsState>) => void;
}
