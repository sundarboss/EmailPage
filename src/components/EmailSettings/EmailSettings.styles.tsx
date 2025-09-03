import styled from 'styled-components';

export const SectionWrapper = styled.section``;

export const SectionHeader = styled.div`
  margin-bottom: 1rem;
  padding: 0 1.5rem;
`;

export const Title = styled.h2`
  font-size: 1.25rem;
  color: var(--color-primary-text);
  margin-bottom: 0.25rem;
`;

export const Subtitle = styled.p`
  font-size: 0.875rem;
  color: var(--color-secondary-text);
`;

export const SettingRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--color-border);
  gap: 1rem;

  &:last-child {
    border-bottom: none;
  }
`;

export const SettingInfo = styled.div`
  flex-grow: 1;
`;

export const SettingLabel = styled.h3`
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-primary-text);
`;

export const SettingDescription = styled.p`
  font-size: 0.875rem;
  color: var(--color-secondary-text);
  margin-top: 0.5rem;
  max-width: 25rem;
`;
