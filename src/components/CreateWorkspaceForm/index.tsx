import React, { FC, useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Dispatch } from 'redux';

import { sendRequest } from 'api';
import { Button, Dialog, Form, Icon, Text } from 'components';
import useInitialFocus from 'hooks/useInitialFocus';
import useForm from 'hooks/useForm';
import { AppState } from 'store';
import { workspaceSchema } from 'utils';
import { clearChannels } from 'store/channels';
import { clearDirectMessages } from 'store/directMessages';
import { clearChannelMessages } from 'store/channelMessages';
import { clearTeammates, requestWorkspaceTeammates } from 'store/teammates';
import { getCurrentWorkspace } from 'store/workspace';
import { addWorkspace } from 'store/workspaces';
import { CreateWorkspaceFormProps } from './types';
import './styles.scss';

type Workspace = {
  name: string;
};

const initialWorkspace = {
  name: '',
};

const CreateWorkspaceForm: FC<CreateWorkspaceFormProps & {
  // eslint-disable-next-line
  modalId?: string;
}> = ({ createWorkspaceFormIsOpen, modalId = undefined }) => {
  const dispatch: Dispatch = useDispatch();
  const { user } = useSelector((state: AppState) => ({
    user: state.user,
  }));
  const [shouldOpenWorkspace, setShouldOpenWorkspace] = useState(false);
  const onSubmit = useCallback(
    async (values: Workspace) => {
      if (user.username === 'stackguest' || user.username === 'stacktestuser') {
        const workspace = {
          id: Math.random(),
          name: values.name,
          ownerId: user.id as number,
          createdAt: Date.now().toString(),
          updatedAt: Date.now().toString(),
        };
        // dispatch to the store
        dispatch(addWorkspace(workspace));
        // close the modal
        createWorkspaceFormIsOpen(false);

        // check whether the newly created workspace should open
        if (shouldOpenWorkspace) {
          dispatch(getCurrentWorkspace(workspace));
          // remove the list of channels from the previous workspace
          dispatch(clearChannels());
          // remove the list of teammates from the previous workspace
          dispatch(clearTeammates());
          // remove the current messages(if any) from the previous workspace
          dispatch(clearChannelMessages());
          // remove the current direct messages(if any) from the previous workspace
          dispatch(clearDirectMessages());
        }
      } else {
        const {
          data: { workspace },
        } = await sendRequest({
          method: 'POST',
          url: '/workspaces',
          data: {
            name: values.name,
            owner: user.id,
          },
        });

        // dispatch action to add it to the store
        dispatch(addWorkspace(workspace));
        // close the modal
        createWorkspaceFormIsOpen(false);

        // check whether the newly created workspace should open
        if (shouldOpenWorkspace) {
          // save current workspace to localStorage
          localStorage.setItem('currentWorkspace', JSON.stringify(workspace));

          dispatch(getCurrentWorkspace(workspace));
          // remove the list of channels from the previous workspace
          dispatch(clearChannels());
          // remove the list of teammates from the previous workspace
          dispatch(clearTeammates());
          // get the list of teammates(which is only the user)
          dispatch(requestWorkspaceTeammates());
          // remove the current messages(if any) from the previous workspace
          dispatch(clearChannelMessages());
          // remove the current direct messages(if any) from the previous workspace
          dispatch(clearDirectMessages());
        }
      }
    },
    [shouldOpenWorkspace]
  );
  const {
    errors,
    handleBlur,
    handleChange,
    handleFocus,
    handleSubmit,
    isFormValid,
    isSubmitting,
    values: workspace,
  } = useForm<Workspace>(initialWorkspace, workspaceSchema, onSubmit);
  const nameInitialRef = useInitialFocus<HTMLInputElement>();

  return (
    <div className="create-workspace">
      <Text modalId={`modal-${modalId}__description`}>
        Workspaces are where you set up your team for a particular project. Then
        you can split up the work via channels.
      </Text>

      {/* Render api response error messages. */}
      {errors.response && errors.response.length > 0 && (
        <div role="alert" className="create-workspace__error">
          <Dialog content={errors.response} failure />
        </div>
      )}

      <Form onSubmit={handleSubmit}>
        <Form.Group flexDirection="column">
          <Form.Input
            error={errors.name}
            label="Name"
            inputId="name"
            onBlur={handleBlur}
            onChange={handleChange}
            onFocus={handleFocus}
            ref={nameInitialRef}
            type="text"
            value={workspace.name}
          />

          <Form.Checkbox
            onChange={() => setShouldOpenWorkspace(prev => !prev)}
            inputId="open"
            label="Open Workspace"
            value={`${shouldOpenWorkspace}`}
          />

          <Text className="create-workspace__message">
            This option will (if checked) open the newly created workspace upon
            creation. To keep the you current workspace, leave unchecked.
          </Text>

          <Button disabled={isSubmitting || !isFormValid} type="submit">
            {isSubmitting ? (
              <Icon color="white" isLoading size="sm" type="spinner" />
            ) : (
              <Text tag="span">Create</Text>
            )}
          </Button>
        </Form.Group>
      </Form>
    </div>
  );
};

export default CreateWorkspaceForm;
