import React from 'react';
import { pageLables } from '../../constants';
import EmailListItem from './EmailListItem/EmailListItem';
import { Card } from '../shared/Card/Card';
import {
  SectionWrapper,
  SectionHeader,
  Title,
  Subtitle,
} from './EmailList.styles';
import { EmailListProps } from './EmailList.types';

const EmailList: React.FC<EmailListProps> = ({ emails }) => {
  const { emailListTitle, emailListSubtitle } = pageLables;
  return (
    <SectionWrapper>
      <SectionHeader>
        <Title>{emailListTitle}</Title>
        <Subtitle>{emailListSubtitle}</Subtitle>
      </SectionHeader>
      <Card>
        <div className="list-wrapper">
          {emails.map((email) => (
            <EmailListItem key={email.address} email={email} />
          ))}
        </div>
      </Card>
    </SectionWrapper>
  );
};

export default EmailList;
