import styled, { css, RuleSet } from 'styled-components';
import { BadgeProps, BadgeVariant } from './Badge.types';

const badgeStyles: Record<BadgeVariant, RuleSet> = {
  primary: css`
    background-color: var(--color-primary-badge-bg);
    color: var(--color-primary-badge-text);
    border: 0.5px solid var(--color-primary-badge-text);
  `,
  verified: css`
    background-color: var(--color-verified-bg);
    color: var(--color-verified-text);
    border: 0.5px solid var(--color-verified-text);
  `,
  unverified: css`
    background-color: var(--color-unverified-bg);
    color: var(--color-unverified-text);
    border: 0.5px solid var(--color-unverified-text);
  `,
};

export const Badge = styled.span<BadgeProps>`
  display: inline-block;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 500;s
  line-height: 1.25;
  border-radius: var(--radius-md);
  text-transform: uppercase;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  ${({ variant = 'unverified' }) => badgeStyles[variant]}
`;
