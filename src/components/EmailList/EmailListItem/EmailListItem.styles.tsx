import styled, { css } from 'styled-components';

export const ItemWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid var(--color-border);
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  &:first-child {
    padding-top: 0;
  }
`;

export const ContentWrapper = styled.div`
  flex-grow: 1;
`;

export const EmailInfo = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const EmailAddress = styled.span`
  font-weight: 500;
  color: var(--color-primary-text);
`;

export const Description = styled.p`
  font-size: 0.875rem;
  color: var(--color-secondary-text);
  margin-top: 0.5rem;
`;

export const OptionsContainer = styled.div`
  position: relative;
  flex-shrink: 0;
`;

const activeStyles = css`
  background-color: #e8e8e8;
  color: var(--color-primary-text);
  border-color: #828282;
`;

export const OptionsButton = styled.button<{ isActive: boolean }>`
  background: none;
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  padding: 0.25rem 0.5rem;
  cursor: pointer;
  color: var(--color-secondary-text);
  line-height: 1;

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 1px;
  }

  &:hover {
    ${activeStyles}
  }

  ${({ isActive }) => isActive && activeStyles}
`;

export const OptionsMenu = styled.div`
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  z-index: 10;
  width: 150px;
  padding: 0.5rem 0;
`;

export const MenuButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.25rem 0.75rem;
  background: none;
  border: none;
  text-align: left;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover,
  &:focus {
    background-color: var(--color-background);
    outline: none;
  }

  &.danger {
    color: var(--color-danger);
  }
`;
