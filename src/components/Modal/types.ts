import { ReactNode } from 'react';

export interface ModalProps {
  className?: string;
  children: ReactNode;
  header?: string;
  nonModal?: boolean; // true when using as popover(false by default)
  onClose?: () => void; // function to be called when close button is clicked
  size?: 'sm' | 'md' | 'lg' | 'fullscreen';
  withOverlay?: boolean; // set dark background
}
