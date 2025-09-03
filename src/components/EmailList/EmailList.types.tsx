export interface Email {
  address: string;
  isPrimary: boolean;
  isVerified: boolean;
}

export interface EmailListProps {
  emails: Email[];
}
