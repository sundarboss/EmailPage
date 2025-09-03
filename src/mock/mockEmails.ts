import { Email } from '../components/EmailList/EmailList.types';

export const initialEmails: Email[] = [
  {
    address: 'primary@example.com',
    isPrimary: true,
    isVerified: true,
  },
  {
    address: 'alternative@example.com',
    isPrimary: false,
    isVerified: true,
  },
  {
    address: 'alternative-unverified@example.com',
    isPrimary: false,
    isVerified: false,
  },
];
