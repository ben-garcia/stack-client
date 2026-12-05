import React, {
  FC,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';

import { Button, Header, Icon } from 'components';
import { ModalProps } from './types';
import './styles.scss';

const Modal: FC<ModalProps> = ({
  nonModal = false,
  header = '',
  children,
  size = 'md',
  className = '',
  onClose = () => {},
  withOverlay = true,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  // Track the element that triggered to modal, so that focus can return
  // when modal is closed.
  const triggerRef = useRef<HTMLElement | null>(null);
  const modalId = useMemo(
    () =>
      Math.random()
        .toString(36)
        .substring(2, 8),
    []
  );
  const classesToAdd = [className.trim(), 'modal', `modal--${size}`]
    .filter(Boolean)
    .join(' ');

  useEffect(() => {
    // Modal needs to be the only interactive element.
    // I already have focus lock. The issue is on mobile. TalkBack and VoiceOver
    // access the accessiblity tree without running Javascript.
    document.getElementById('root')!.inert = true;

    // Get a reference to the button that triggered the modal.
    triggerRef.current = document.activeElement as HTMLElement;

    const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
      'button:enabled, input:enabled, textarea:enabled'
    );

    if (focusableElements && focusableElements.length > 0) {
      const secondElement = focusableElements[1];
      const secondTagName = secondElement?.tagName;

      if (
        secondElement &&
        (secondTagName === 'INPUT' || secondTagName === 'TEXTAREA')
      ) {
        // Focus for input or textarea element in forms.
        secondElement.focus();
      } else {
        // Focus goes to logout button.
        focusableElements[0].focus();
      }
    }

    // eslint-disable-next-line consistent-return
    return () => {
      // Restore default behavior before trigger can receive focus.
      document.getElementById('root')!.inert = false;
      // Return focus to the button that triggered it.
      if (triggerRef.current) triggerRef.current.focus();
    };
  }, []);

  const handleKeypress = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape' && withOverlay) {
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        const focusableElements = modalRef.current!.querySelectorAll<
          HTMLElement
        >(
          'button:enabled, input:enabled, textarea:enabled, select:enabled, a[href]'
        );

        if (focusableElements.length === 0) return;

        const firstFocusableElement = focusableElements[0];
        const lastFocusableElement =
          focusableElements[focusableElements.length - 1];

        // Shift + Tab: If the first element has focus,
        // wrap to the last focusable element
        if (
          event.shiftKey &&
          document.activeElement === firstFocusableElement
        ) {
          lastFocusableElement.focus();
          event.preventDefault();
        }
        // Tab: If the last element has focus,
        // wrap to the first focusable element
        else if (
          !event.shiftKey &&
          document.activeElement === lastFocusableElement
        ) {
          firstFocusableElement.focus();
          event.preventDefault();
        }
      }
    },
    [onClose]
  );

  const handleClick = useCallback(() => {
    onClose();
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeypress);
    return () => {
      window.removeEventListener('keydown', handleKeypress);
    };
  }, [handleKeypress]);

  return createPortal(
    <>
      <div
        aria-hidden="true"
        className={
          withOverlay
            ? 'modal-overlay modal-overlay--dark'
            : 'modal-overlay modal-overlay--transparent'
        }
        onClick={handleClick}
      />

      <div className="modal-container">
        <section
          aria-modal="true"
          aria-labelledby={!nonModal ? `modal-${modalId}__label` : undefined}
          aria-describedby={
            !nonModal ? `modal-${modalId}__description` : undefined
          }
          role="dialog"
          ref={modalRef}
          className={classesToAdd}
        >
          {header?.trim() !== '' && (
            <Button
              ariaLabel="Close the modal"
              className="modal__close-button"
              color="transparent"
              onClick={onClose}
            >
              <Icon
                type="times"
                color="black"
                size="sm"
                className="modal__times-icon"
              />
            </Button>
          )}

          {header?.trim() !== '' && (
            <Header
              className="modal__header"
              headerPosition="center"
              heading={header}
              modalId={modalId}
            />
          )}

          {React.Children.map(children, child => {
            if (isValidElement<any>(child)) {
              return cloneElement(child, { modalId });
            }
            return child;
          })}
        </section>
      </div>
    </>,
    document.getElementById('modal-root') as Element
  );
};

export default Modal;
