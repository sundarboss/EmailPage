import React from 'react';
import { pageLables } from '../../constants';
import { Card } from '../shared/Card/Card';
import { Dropdown } from '../shared/Dropdown/Dropdown';
import { ToggleSwitch } from '../shared/ToggleSwitch/ToggleSwitch';
import { DropdownOption } from '../shared/Dropdown/Dropdown.types';
import {
  SectionWrapper,
  SectionHeader,
  Title,
  Subtitle,
  SettingRow,
  SettingInfo,
  SettingLabel,
  SettingDescription,
} from './EmailSettings.styles';
import { EmailSettingsProps } from './EmailSettings.types';

const EmailSettings: React.FC<EmailSettingsProps> = ({
  emails,
  settings,
  onSettingsChange,
}) => {
  const {
    emailSettingsTitle,
    emailSettingsSubtitle,
    primaryEmailSettingTitle,
    primaryEmailSettingDescription,
    backupEmailSettingTitle,
    backupEmailSettingDescription,
    privateEmailSettingTitle,
    privateEmailSettingDescription,
  } = pageLables;

  const verifiedEmails = emails.filter((e) => e.isVerified);
  const primaryEmailOptions: DropdownOption[] = verifiedEmails.map((e) => ({
    value: e.address,
    label: e.address,
  }));
  const backupEmailOptions: DropdownOption[] = [
    ...verifiedEmails.map((e) => ({ value: e.address, label: e.address })),
    { value: 'all', label: 'Allow all verified emails' },
  ];

  return (
    <SectionWrapper>
      <SectionHeader>
        <Title>{emailSettingsTitle}</Title>
        <Subtitle>{emailSettingsSubtitle}</Subtitle>
      </SectionHeader>
      <Card>
        <div>
          <SettingRow>
            <SettingInfo>
              <SettingLabel>{primaryEmailSettingTitle}</SettingLabel>
              <SettingDescription>
                {primaryEmailSettingDescription}
              </SettingDescription>
            </SettingInfo>
            <Dropdown
              id="primary-email"
              label="Primary email address"
              options={primaryEmailOptions}
              selectedValue={settings.primaryEmail}
              onSelect={(value) => onSettingsChange({ primaryEmail: value })}
            />
          </SettingRow>
          <SettingRow>
            <SettingInfo>
              <SettingLabel>{backupEmailSettingTitle}</SettingLabel>
              <SettingDescription>
                {backupEmailSettingDescription}
              </SettingDescription>
            </SettingInfo>
            <Dropdown
              id="backup-email"
              label="Backup email address"
              options={backupEmailOptions}
              selectedValue={settings.backupEmail}
              onSelect={(value) => onSettingsChange({ backupEmail: value })}
            />
          </SettingRow>
          <SettingRow>
            <SettingInfo>
              <SettingLabel>{privateEmailSettingTitle}</SettingLabel>
              <SettingDescription>
                {privateEmailSettingDescription}
              </SettingDescription>
            </SettingInfo>
            <ToggleSwitch
              id="privacy-toggle"
              label="Keep my email addresses private"
              checked={settings.isPrivate}
              onChange={(checked) => onSettingsChange({ isPrivate: checked })}
            />
          </SettingRow>
        </div>
      </Card>
    </SectionWrapper>
  );
};

export default EmailSettings;
