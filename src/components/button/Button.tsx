import styled from "styled-components";
import { Button as StyledButton } from "@headlessui/react";

export const Button = styled(StyledButton)`
  width: 100%;
  padding: 14px 24px;
  border: none;
  border-radius: 12px;

  background: #4f46e5;
  color: white;

  font-size: 16px;
  font-weight: 600;
  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    background: #4338ca;
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 3px solid #a5b4fc;
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;
