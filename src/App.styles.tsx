import styled from 'styled-components';

export const NavBar = styled.nav`
  width: 100%;
  background-color: var(--color-surface);
  padding: 0.75rem 0;
  border-bottom: 0.5px solid var(--color-border);
`;

export const Header = styled.header`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const MainContainer = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
`;

export const BackButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary-text);
  text-decoration: none;
  padding: 0.25rem;
  border-radius: 50%;

  &:hover {
    background-color: var(--color-border);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`;

export const PageTitle = styled.h1`
  font-size: 1.125rem;
  font-weight: 500;
`;

export const MainContent = styled.main`
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;
