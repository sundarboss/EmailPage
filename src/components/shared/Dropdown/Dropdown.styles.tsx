import styled from 'styled-components';

export const DropdownContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 300px;
`;

export const DropdownButton = styled.button`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 0.5rem 0.75rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  text-align: left;
  cursor: pointer;
  //box-shadow: var(--shadow-sm, 0 1px 2px 0 rgb(0 0 0 / 0.5));
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  transition:
    background-color 150ms ease-in-out,
    border-color 150ms ease-in-out;

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`;

export const DropdownMenu = styled.ul`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  width: 100%;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  list-style: none;
  padding: 0.5rem 0;
  z-index: 10;
`;

export const DropdownItem = styled.li<{ isSelected: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover,
  &:focus {
    background-color: var(--color-background);
    outline: none;
  }

  svg {
    color: var(--color-primary-text);
    visibility: ${({ isSelected }) => (isSelected ? 'visible' : 'hidden')};
  }
`;
