import React, { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon, CheckIcon } from '../../../assets/icons';
import {
  DropdownContainer,
  DropdownItem,
  DropdownButton,
  DropdownMenu,
} from './Dropdown.styles';
import { DropdownProps } from './Dropdown.types';

export const Dropdown: React.FC<DropdownProps> = ({
  id,
  label,
  options,
  selectedValue,
  onSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (value: string) => {
    onSelect(value);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const selectedLabel =
    options.find((opt) => opt.value === selectedValue)?.label || '';

  return (
    <DropdownContainer ref={containerRef}>
      <label id={`${id}-label`} className="sr-only">
        {label}
      </label>
      <DropdownButton
        ref={buttonRef}
        id={`${id}-button`}
        aria-haspopup="listbox"
        aria-labelledby={`${id}-label ${id}-button`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedLabel}</span>
        <ChevronDownIcon />
      </DropdownButton>
      {isOpen && (
        <DropdownMenu role="listbox" aria-labelledby={`${id}-label`}>
          {options.map((option) => (
            <DropdownItem
              key={option.value}
              role="option"
              aria-selected={option.value === selectedValue}
              isSelected={option.value === selectedValue}
              onClick={() => handleSelect(option.value)}
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleSelect(option.value)}
            >
              <span>{option.label}</span>
              <CheckIcon />
            </DropdownItem>
          ))}
        </DropdownMenu>
      )}
    </DropdownContainer>
  );
};
