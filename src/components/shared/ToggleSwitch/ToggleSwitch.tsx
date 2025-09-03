import React from 'react';
import { SwitchLabel, SwitchInput, Slider } from './ToggleSwitch.styles';
import { ToggleSwitchProps } from './ToggleSwitch.types';

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  id,
  label,
  checked,
  onChange,
}) => {
  return (
    <SwitchLabel htmlFor={id}>
      <span className="sr-only">{label}</span>
      <SwitchInput
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-label={label}
      />
      <Slider aria-hidden="true" />
    </SwitchLabel>
  );
};
