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

import { Button, Form, Icon, Text } from 'components';
import { sendRequest } from 'api';
import { AppState } from 'store';
import { closeInvitePeopleModal } from 'store/invitePeopleModal';
import { addTeammate } from 'store/teammates/actions';
import { Teammate } from 'store/teammates/types';
import { InvitePeopleFormProps, Username, UsernameValues } from './types';
import './styles.scss';

const InvitePeopleForm: FC<InvitePeopleFormProps> = ({
  modalId = undefined,
}) => {
  const dispatch: Dispatch = useDispatch();
  const { currentWorkspace, user } = useSelector((state: AppState) => ({
    currentWorkspace: state.currentWorkspace,
    user: state.user,
  }));
  // variable used to map through the number of input fields
  const [usernames, setUsernames] = useState<Username[]>([
    {
      id: 1,
      key: Math.random() * 100,
      visible: true,
    },
  ]);
  // keep track of the user inputs
  const [values, setValues] = useState<UsernameValues>({
    'username-1': '',
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  // References for all rendered inputs.
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);

    // close the modal
    dispatch(closeInvitePeopleModal());

    let isSubmittable: boolean = false;
    const invalidIds: number[] = [];
    usernames
      .filter(u => !u.visible)
      .forEach(u => {
        invalidIds.push(u.id);
      });

    // add ids of those usernames that aren't at least 5 characters
    // or the username entered is equal to the owner of the workspace
    // to the invalidIds array.
    Object.entries(values).forEach(([key, value]) => {
      if (value.length < 6 || value === user.username) {
        invalidIds.push(Number(key[key.length - 1]));
      }
    });

    // copy of the state
    const members = { ...values };

    // loop through the members array and delete
    // those usernames that the usernames has removed.
    invalidIds.forEach((i: number) => {
      delete members[`username-${i}`];
    });

    // make sure inputs have values before submitting
    Object.values(members).forEach((value: string) => {
      if (value.length !== 0) {
        isSubmittable = true;
      }
    });

    if (isSubmittable) {
      try {
        if (
          user.username === 'stackguest' ||
          user.username === 'stacktestuser'
        ) {
          // loop through the usernames
          Object.values(values).forEach((username: string) => {
            const teammate = {
              id: Math.random(),
              username,
            };
            // add to the store
            dispatch(addTeammate(teammate));
          });
        } else {
          const {
            data: { teammates },
          } = await sendRequest({
            method: 'PUT',
            url: `/workspaces/${currentWorkspace.id}`,
            data: members,
          });

          // loop through each teamate returned from the server
          // which are the teammates added.
          teammates.forEach((teammate: Teammate) => {
            // dispatch action to add new teammate
            dispatch(addTeammate(teammate));
          });
        }
      } catch (err) {
        // eslint-disable-next-line
        console.log('InvitePeopleForm handleSubmit error: ', { err });
        setIsSubmitting(false);
      }
    }
  };

  const hideInput = (e: SyntheticEvent) => {
    if (usernames.length > 1) {
      const usernameId = Number(
        e.currentTarget.getAttribute('data-usernameid')
      );
      // find the correct username from the state
      const usernameToDismiss = usernames.find(
        (u: Username) => u.id === usernameId
      );
      // make sure it isn't rendered
      // as the user has choosen to remove it
      usernameToDismiss!.visible = false;

      setUsernames([...usernames]);
    }
  };
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const id = Number(e.target.name.split('-')[1]);

    setValues({
      ...values,
      [`username-${id}`]: e.target.value,
    });
  };

  useEffect(() => {
    const { length } = Object.values(values);
    inputRefs.current = inputRefs.current.slice(0, length);

    // Using setTimeout here to focus the initial input.
    setTimeout(() => {
      inputRefs.current[length - 1]!.focus();
    }, 0);
  }, [values]);

  return (
    <div className="invite-people-form">
      <Text
        modalId={`modal-${modalId}__description`}
        className="invite-people-form__sub-header"
      >
        Invite people who are part of your team.
      </Text>

      <Form onSubmit={handleSubmit}>
        <Form.Group>
          {usernames.map(
            (u: Username, index: number) =>
              u.visible && (
                <div
                  key={`${u.key}--${u.id}`}
                  className="invite-people-form__group"
                >
                  <Form.Input
                    inputId={`username-${u.id}`}
                    label="Username"
                    onChange={handleChange}
                    ref={(el: HTMLInputElement) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    value={values[`username-${u.id}`]}
                  />

                  <Button
                    className="invite-people-form__delete-button"
                    color="transparent"
                    customAttribute={{ usernameId: `${u.id}` }}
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
            setUsernames([
              ...usernames,
              {
                id: usernames.length + 1,
                key: Math.random() * (usernames.length + 100),
                visible: true,
              },
            ]);
            setValues({
              ...values,
              [`username-${usernames.length + 1}`]: '',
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

        <Button type="submit">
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
