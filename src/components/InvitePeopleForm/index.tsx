import React, {
  ChangeEvent,
  FC,
  FormEvent,
  SyntheticEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Dispatch } from 'redux';

import { Button, Dialog, Form, Icon, Text } from 'components';
import { sendRequest } from 'api';
import { AppState, Teammate, addTeammate, closeInvitePeopleModal } from 'store';
import { InvitePeopleFormProps } from './types';
import './styles.scss';

interface UserValue {
  isVisible: boolean;
  value: string;
}

type UserMap = Map<string, UserValue>;

const InvitePeopleForm: FC<InvitePeopleFormProps> = ({
  modalId = undefined,
}) => {
  const dispatch: Dispatch = useDispatch();
  const { currentWorkspace, user } = useSelector((state: AppState) => ({
    currentWorkspace: state.currentWorkspace,
    user: state.user,
  }));
  const [users, setUsers] = useState<UserMap>(
    new Map(Object.entries({ 1: { isVisible: true, value: '' } }))
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  // References for all rendered inputs.
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const areFieldsValid = Array.from(users.values())
    .filter(({ isVisible }) => isVisible)
    .every(({ value }) => value !== '' && value.length >= 6);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);

    const newErrors: string[] = [];

    Array.from(users)
      // Ignore delete inputs
      .filter(([_, { isVisible }]) => isVisible)
      .forEach(([, { value }]) => {
        if (value === 'stackguest' || value === 'stacktestuser') {
          newErrors.push('You cannot add a test account.');
        }
        if (value === user.username) {
          newErrors.push('You cannot add yourself.');
        }
        if (value === '') {
          newErrors.push('Username is a required field.');
        }
        if (value.length < 6) {
          newErrors.push('Username must be at least 6 characters long.');
        }
      });

    if (newErrors.length > 0) {
      // Render errors messages and exit.
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    // Data to send to the server.
    // Given that users map includes the usernames from the deleted inputs.
    // So, filter them out.
    const members = Array.from(users.values())
      .filter(({ isVisible }) => isVisible)
      .map(({ value }) => value);

    if (user.username === 'stackguest' || user.username === 'stacktestuser') {
      // Test accounts don't modify the database.
      // Update the Redux store with the new teammates.
      Array.from(users).forEach(([_, { value: username }]) => {
        dispatch(
          addTeammate({
            id: Math.random(),
            username,
          })
        );
      });
      setIsSubmitting(false);
      dispatch(closeInvitePeopleModal());
      return;
    } else {
      try {
        const {
          data: { teammates },
        } = await sendRequest({
          method: 'PATCH',
          url: `/workspaces/${currentWorkspace.id}`,
          data: members,
        });

        // loop through each teamate returned from the server
        // which are the teammates added.
        teammates.forEach((teammate: Teammate) => {
          // dispatch action to add new teammate
          dispatch(addTeammate(teammate));
        });
        // close the modal
        dispatch(closeInvitePeopleModal());
      } catch (err) {
        // eslint-disable-next-line
        // console.log('InvitePeopleForm handleSubmit error: ', err);
        if ((err as any).response?.status === 400) {
          const updatedErrors: string[] = [];
          (err as any).response?.data.invalidUsernames.forEach(
            (username: string) => {
              updatedErrors.push(`${username} not found.`);
            }
          );
          setErrors(updatedErrors);
        } else {
          const message =
            (err as any)?.message || 'Something went wrong. Please try again.';
          setErrors([message]);
        }
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const hideInput = (e: SyntheticEvent) => {
    const visibleInputs = Array.from(users.values()).map(
      ({ isVisible }) => isVisible
    );
    if (visibleInputs.length > 1) {
      const id = e.currentTarget.getAttribute('data-usernameid');
      setUsers(prev => {
        const updatedUsers = new Map(prev);
        const updateUser = updatedUsers.get(id as string);
        updateUser!.isVisible = false;
        return updatedUsers;
      });
    }
  };
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const id = name.split('-')[1];

    setUsers(prev => {
      const newUsers = new Map(prev);
      newUsers.set(id, { isVisible: true, value });

      return newUsers;
    });
  };

  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, users.size);

    // Using setTimeout here to focus the initial input.
    setTimeout(() => {
      inputRefs.current[users.size - 1]!.focus();
    }, 0);
  }, [users.size]);

  return (
    <div className="invite-people-form">
      <Text
        modalId={`modal-${modalId}__description`}
        className="invite-people-form__sub-header"
      >
        Invite people who are part of your team.
      </Text>

      {/* Render api response error messages. */}
      {errors && errors.length > 0 && (
        <div role="alert" className="invite-people-orm__error">
          <Dialog content={errors} failure />
        </div>
      )}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="invite-people-form__group">
          {Array.from(users).map(
            ([key, value], index) =>
              value.isVisible && (
                <div className="invite-people-form__inner" key={key}>
                  <Form.Input
                    inputId={`username-${key}`}
                    label="Username"
                    onChange={handleChange}
                    ref={(el: HTMLInputElement) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    value={value.value}
                  />

                  <Button
                    className="invite-people-form__delete-button"
                    color="transparent"
                    customAttribute={{ usernameId: `${key}` }}
                    onClick={hideInput}
                    /* NOTE: NO NOT REMOVE
                               Historically, button element was designed primarily
                               to submit forms. So, browsers treat type="submit" as fallback
                               when it's omitted or invalid.
                               OMITTING IT CAUSES THE FORM TO SUBMIT AND CLOSES THE MODAL.
                     */
                    type="button"
                  >
                    <Icon
                      type="times"
                      size="sm"
                      className="invite-people-form__times-icon"
                    />
                  </Button>
                </div>
              )
          )}
        </Form.Group>

        <Button
          className="invite-people-form__add-input-button"
          color="transparent"
          onClick={() => {
            setUsers(prev => {
              const newUsers = new Map(prev);
              newUsers.set(String(users.size + 1), {
                isVisible: true,
                value: '',
              });
              return newUsers;
            });
          }}
          /* NOTE: NO NOT REMOVE
                     Historically, button element was designed primarily
                     to submit forms. So, browsers treat type="submit" as fallback
                     when it's omitted or invalid.
                     OMITTING IT CAUSES THE FORM TO SUBMIT INSTEAD OF ADDING A
                     NEW INPUT FIELD.
                     Fixes: Uncaught TypeError: can't access property "focus", inputRefs.current[(length - 1)] is null
            */
          type="button"
        >
          <Icon
            type="plus"
            size="sm"
            className="invite-people-form__plus-icon"
          />
          <Text tag="span" size="sm" className="invite-people-form__add-text">
            Add another
          </Text>
        </Button>

        <Text className="invite-people-form__message">
          New members will automatically join public channels.
        </Text>

        <Button disabled={isSubmitting || !areFieldsValid} type="submit">
          {isSubmitting ? (
            <Icon color="white" isLoading size="sm" type="spinner" />
          ) : (
            <Text tag="span">Send Invitation/s</Text>
          )}
        </Button>
      </Form>
    </div>
  );
};

export default InvitePeopleForm;
