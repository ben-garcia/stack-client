// import React, { ChangeEvent, FC, FocusEvent, FormEvent, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { Dispatch } from 'redux';
//
// import { sendRequest } from 'api';
// import { Button, Form, Icon, Text } from 'components';
// import useInitialFocus from 'hooks/useInitialFocus';
// import { AppState } from 'store';
// import { getCurrentChannel } from 'store/channel';
// import { addChannel } from 'store/channels';
// import { clearDirectMessages } from 'store/directMessages';
// import { addMember, clearMembers } from 'store/members';
// import { clearChannelMessages } from 'store/channelMessages';
// import { getCurrentTeammate } from 'store/teammate';
// import { Teammate } from 'store/teammates';
// import { Channel, ChannelErrors, CreateChannelFormProps } from './types';
// import './styles.scss';
//
// const CreateChannelForm: FC<CreateChannelFormProps> = ({
//   createChannelFormIsOpen,
//   modalId = undefined,
// }) => {
//   const dispatch: Dispatch = useDispatch();
//   const {
//     currentTeammate,
//     currentWorkspace,
//     directMessages,
//     channelMessages,
//     teammates,
//     user,
//   } = useSelector((state: AppState) => ({
//     currentTeammate: state.currentTeammate,
//     currentWorkspace: state.currentWorkspace,
//     directMessages: state.directMessages.list,
//     channelMessages: state.channelMessages.list,
//     teammates: state.teammates.list,
//     user: state.user,
//   }));
//   const [channel, setChannel] = useState<Channel>({
//     name: '',
//     description: '',
//     private: false,
//   });
//   const [errors, setErrors] = useState<ChannelErrors>({
//     name: '',
//     description: '',
//   });
//   const [disableButton, setDisableButton] = useState<boolean>(true);
//   const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
//   const nameInputRef = useInitialFocus<HTMLInputElement>();
//
//   // TODO: move 'handle' functions to a seperate file so that it's easier to
//   // mock then during testing
//   const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
//     if (e.target.value === '') {
//       setErrors({
//         ...errors,
//         [e.target.name]: 'required',
//       });
//     }
//   };
//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     // check if the event referes to the checkbox
//     if (e.target.name === 'private') {
//       setChannel({
//         ...channel,
//         private: e.target.checked,
//       });
//       // no need to continue
//       return;
//     }
//
//     // if no errors and channel name, description are not empty then enable submit button
//     if (
//       errors.description === '' &&
//       errors.name === '' &&
//       channel.name !== '' &&
//       channel.description !== ''
//     ) {
//       setDisableButton(false);
//     }
//
//     if (e.target.value === '') {
//       setErrors({
//         ...errors,
//         [e.target.name]: 'required',
//       });
//     } else {
//       setErrors({
//         ...errors,
//         [e.target.name]: '',
//       });
//     }
//
//     setChannel({
//       ...channel,
//       [e.target.name]: e.target.value,
//     });
//   };
//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//
//     setIsSubmitting(true);
//
//     //  make sure there are no errors and that current workspace id is
//     // set before sending the request.
//     if (
//       errors.name === '' &&
//       errors.description === '' &&
//       currentWorkspace.id !== 0
//     ) {
//       try {
//         // data to send to the server in the request object
//         const data: any = {
//           channel: {
//             ...channel,
//             workspace: currentWorkspace.id,
//           },
//           userId: user.id,
//         };
//
//         // make sure that there is at least one teammate
//         // and channel is set to public
//         if (teammates.length > 0 && !channel.private) {
//           data.channel.members = teammates.map((t: Teammate) => t.username);
//         }
//
//         if (
//           user.username === 'stackguest' ||
//           user.username === 'stacktestuser'
//         ) {
//           const newChannel = {
//             ...channel,
//             id: Math.random(),
//             topic: '',
//             createdAt: Date.now().toString(),
//             updatedAt: Date.now().toString(),
//           };
//           // dispatch action to remove all current members
//           dispatch(clearMembers());
//           // dispatch action to remove all messages
//           dispatch(clearChannelMessages());
//           // dispatch action to add newly created channel to the store.
//           dispatch(addChannel(newChannel));
//           // dispatch action to change the current channel in the store
//           dispatch(getCurrentChannel(newChannel));
//           // close the create channel modal
//           createChannelFormIsOpen(false);
//         } else {
//           const {
//             data: { channel: newChannel },
//           } = await sendRequest({
//             method: 'POST',
//             url: '/channels',
//             data,
//           });
//
//           // dispatch action to remove all current members
//           dispatch(clearMembers());
//           // dispatch action to add newly created channel to the store.
//           dispatch(addChannel(newChannel));
//           // store the newly created channel in local storage
//           localStorage.setItem('currentChannel', JSON.stringify(newChannel));
//           // dispatch action to change the current channel in the store
//           dispatch(getCurrentChannel(newChannel));
//           // dispatch action to clear all channel messages(if needed)
//           if (channelMessages.length !== 0) {
//             dispatch(clearChannelMessages());
//           }
//           // dispatch action to clear all direct messages(if needed)
//           if (directMessages.length !== 0) {
//             dispatch(clearDirectMessages());
//           }
//           // clear current teammate
//           if (currentTeammate.id) {
//             localStorage.removeItem('currentTeammate');
//             // clear the current teammate to
//             dispatch(
//               getCurrentTeammate({
//                 id: 0,
//                 username: '',
//               })
//             );
//           }
//           // dispatch action to add workspace teammates as channel's members
//           if (data.channel.members && data.channel.members.length > 0) {
//             data.channel.members.forEach((t: Teammate) => {
//               dispatch(addMember(t));
//             });
//           }
//           // close the create channel modal
//           createChannelFormIsOpen(false);
//         }
//       } catch (err) {
//         // eslint-disable-next-line
//         console.log('handleSubmit error: ', err);
//         setIsSubmitting(false);
//       }
//     }
//   };
//
//   return (
//     <div className="create-channel">
//       <Text modalId={`modal-${modalId}__description`}>
//         Channels are where your team communicates. They’re best when organized
//         around a topic — #marketing, for example.
//       </Text>
//
//       <Form onSubmit={handleSubmit}>
//         <Form.Group flexDirection="column">
//           <Form.Input
//             error={errors.name}
//             inputId="name"
//             label="Name"
//             onBlur={handleBlur}
//             onChange={handleChange}
//             ref={nameInputRef}
//             type="text"
//             value={channel.name}
//           />
//
//           <Form.Input
//             onBlur={handleBlur}
//             onChange={handleChange}
//             inputId="description"
//             type="text"
//             label="Description"
//             value={channel.description}
//             error={errors.description}
//           />
//
//           <Form.Checkbox
//             onChange={handleChange}
//             inputId="private"
//             label="Make Private"
//             value={`${channel.private}`}
//           />
//         </Form.Group>
//
//         <Text className="create-channel__message">
//           When a channel is set to private, it can only be viewed or joined by
//           invitation.
//         </Text>
//
//         <Text className="create-channel__message">
//           When a channel is set to public, ALL teammates will be added as
//           members of the channel.
//         </Text>
//
//         <Button type="submit" disabled={disableButton && !isSubmitting}>
//           {isSubmitting ? (
//             <Icon color="white" isLoading size="sm" type="spinner" />
//           ) : (
//             <Text tag="span">Create</Text>
//           )}
//         </Button>
//       </Form>
//     </div>
//   );
// };
//
// export default CreateChannelForm;

import React, { FC, useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Dispatch } from 'redux';

import { sendRequest } from 'api';
import { Button, Dialog, Form, Icon, Text } from 'components';
import useInitialFocus from 'hooks/useInitialFocus';
import useForm from 'hooks/useForm';
import { AppState } from 'store';
import { getCurrentChannel } from 'store/channel';
import { addChannel } from 'store/channels';
import { clearDirectMessages } from 'store/directMessages';
import { addMember, clearMembers } from 'store/members';
import { clearChannelMessages } from 'store/channelMessages';
import { getCurrentTeammate } from 'store/teammate';
import { Teammate } from 'store/teammates';
import { channelSchema } from 'utils';
import { Channel, CreateChannelFormProps } from './types';
import './styles.scss';

type ChannelFormFields = Omit<Channel, 'private'>;

const initialChannelFormFields = {
  name: '',
  description: '',
};

const CreateChannelForm: FC<CreateChannelFormProps> = ({
  createChannelFormIsOpen,
  modalId = undefined,
}) => {
  const dispatch: Dispatch = useDispatch();
  const {
    currentTeammate,
    currentWorkspace,
    directMessages,
    channelMessages,
    teammates,
    user,
  } = useSelector((state: AppState) => ({
    currentTeammate: state.currentTeammate,
    currentWorkspace: state.currentWorkspace,
    directMessages: state.directMessages.list,
    channelMessages: state.channelMessages.list,
    teammates: state.teammates.list,
    user: state.user,
  }));
  const nameInputRef = useInitialFocus<HTMLInputElement>();
  const [isChannelPrivate, setIsChannelPrivate] = useState(false);
  const onSubmit = useCallback(
    async (values: ChannelFormFields) => {
      // make sure that current workspace id is set before sending the request.
      if (currentWorkspace.id === 0) return;

      // data to send to the server in the request object
      const data: any = {
        channel: {
          ...values,
          private: isChannelPrivate,
          workspace: currentWorkspace.id,
        },
        userId: user.id,
      };

      // make sure that there is at least one teammate
      // and channel is set to public
      if (teammates.length > 0 && !isChannelPrivate) {
        data.channel.members = teammates.map((t: Teammate) => t.username);
      }

      if (user.username === 'stackguest' || user.username === 'stacktestuser') {
        // Since work done with test accounts isn't saved, update Redux store with new channel.
        const newChannel = {
          ...values,
          private: isChannelPrivate,
          id: Math.random(),
          topic: '',
          createdAt: Date.now().toString(),
          updatedAt: Date.now().toString(),
        };
        // dispatch action to remove all current members
        dispatch(clearMembers());
        // dispatch action to remove all messages
        dispatch(clearChannelMessages());
        // dispatch action to add newly created channel to the store.
        dispatch(addChannel(newChannel));
        // dispatch action to change the current channel in the store
        dispatch(getCurrentChannel(newChannel));
        // close the create channel modal
        createChannelFormIsOpen(false);
      } else {
        const {
          data: { channel: newChannel },
        } = await sendRequest({
          method: 'POST',
          url: '/channels',
          data,
        });

        // dispatch action to remove all current members
        dispatch(clearMembers());
        // dispatch action to add newly created channel to the store.
        dispatch(addChannel(newChannel));
        // store the newly created channel in local storage
        localStorage.setItem('currentChannel', JSON.stringify(newChannel));
        // dispatch action to change the current channel in the store
        dispatch(getCurrentChannel(newChannel));
        // dispatch action to clear all channel messages(if needed)
        if (channelMessages.length !== 0) {
          dispatch(clearChannelMessages());
        }
        // dispatch action to clear all direct messages(if needed)
        if (directMessages.length !== 0) {
          dispatch(clearDirectMessages());
        }
        // clear current teammate
        if (currentTeammate.id) {
          localStorage.removeItem('currentTeammate');
          // clear the current teammate to
          dispatch(
            getCurrentTeammate({
              id: 0,
              username: '',
            })
          );
        }
        // dispatch action to add workspace teammates as channel's members
        if (data.channel.members && data.channel.members.length > 0) {
          data.channel.members.forEach((t: Teammate) => {
            dispatch(addMember(t));
          });
        }
        // close the create channel modal
        createChannelFormIsOpen(false);
      }
    },
    [currentWorkspace.id, isChannelPrivate]
  );
  const {
    errors,
    handleBlur,
    handleChange,
    handleFocus,
    handleSubmit,
    isFormValid,
    isSubmitting,
    values: channel,
  } = useForm(initialChannelFormFields, channelSchema, onSubmit);

  return (
    <div className="create-channel">
      <Text modalId={`modal-${modalId}__description`}>
        Channels are where your team communicates. They’re best when organized
        around a topic — #marketing, for example.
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
            inputId="name"
            label="Name"
            onBlur={handleBlur}
            onChange={handleChange}
            onFocus={handleFocus}
            ref={nameInputRef}
            type="text"
            value={channel.name}
          />

          <Form.Input
            error={errors.description}
            onBlur={handleBlur}
            onChange={handleChange}
            onFocus={handleFocus}
            inputId="description"
            label="Description"
            type="text"
            value={channel.description}
          />

          <Form.Checkbox
            onChange={() => setIsChannelPrivate(prev => !prev)}
            inputId="private"
            label="Make Private"
            value={`${isChannelPrivate}`}
          />
        </Form.Group>

        <Text className="create-channel__message">
          When a channel is set to private, it can only be viewed or joined by
          invitation.
        </Text>

        <Text className="create-channel__message">
          When a channel is set to public, ALL teammates will be added as
          members of the channel.
        </Text>

        <Button disabled={isSubmitting || !isFormValid} type="submit">
          {isSubmitting ? (
            <Icon color="white" isLoading size="sm" type="spinner" />
          ) : (
            <Text tag="span">Create</Text>
          )}
        </Button>
      </Form>
    </div>
  );
};

export default CreateChannelForm;
