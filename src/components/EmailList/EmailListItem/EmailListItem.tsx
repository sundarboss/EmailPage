import React, { useState, useRef, useEffect } from 'react';
import { pageLables } from '../../../constants';
import { EllipsisIcon, ManageIcon, RemoveIcon } from '../../../assets/icons';
import { Badge } from '../../shared/Badge/Badge';
import {
  ItemWrapper,
  ContentWrapper,
  EmailInfo,
  EmailAddress,
  Description,
  OptionsContainer,
  OptionsButton,
  OptionsMenu,
  MenuButton,
} from './EmailListItem.styles';
import { EmailListItemProps } from './EmailListItem.types';

const EmailListItem: React.FC<EmailListItemProps> = ({ email }) => {
  const {
    primaryLabel,
    verifiedLabel,
    unverifiedLabel,
    primaryEmailDescription,
    manageLabel,
    removeLabel,
  } = pageLables;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <ItemWrapper>
      <ContentWrapper>
        <EmailInfo>
          <EmailAddress>{email.address}</EmailAddress>
          {email.isPrimary && <Badge variant="primary">{primaryLabel}</Badge>}
          <Badge variant={email.isVerified ? 'verified' : 'unverified'}>
            {email.isVerified ? verifiedLabel : unverifiedLabel}
          </Badge>
        </EmailInfo>
        {email.isPrimary && (
          <Description>{primaryEmailDescription}</Description>
        )}
      </ContentWrapper>
      <OptionsContainer ref={menuRef}>
        <OptionsButton
          aria-label={`Options for ${email.address}`}
          aria-haspopup="true"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          isActive={menuOpen}
        >
          <EllipsisIcon />
        </OptionsButton>
        {menuOpen && (
          <OptionsMenu role="menu">
            <MenuButton role="menuitem">
              <ManageIcon /> {manageLabel}
            </MenuButton>
            <MenuButton role="menuitem" className="danger">
              <RemoveIcon /> {removeLabel}
            </MenuButton>
          </OptionsMenu>
        )}
      </OptionsContainer>
    </ItemWrapper>
  );
};

export default EmailListItem;
