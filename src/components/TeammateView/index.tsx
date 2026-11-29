import React from 'react';
import { useSelector } from 'react-redux';

import { Icon, Text } from 'components';
import { AppState } from 'store';
import { ViewWrapperProps } from './types';
import './styles.scss';

const TeammateView: React.FC<ViewWrapperProps> = ({ className = '' }) => {
  const { currentChannel, currentTeammate, user } = useSelector(
    (state: AppState) => ({
      currentChannel: state.currentChannel,
      currentTeammate: state.currentTeammate,
      user: state.user,
    })
  );
  const classesToAdd = [className.trim(), 'teammate-view']
    .filter(Boolean)
    .join(' ');

  return (
    <section
      aria-labelledby="channel-view-heading"
      className={classesToAdd.trim() !== '' ? classesToAdd : undefined}
    >
      {currentChannel.id || currentTeammate.id ? (
        <header className="teammate-view__header">
          <h1 id="channel-view-heading">
            <Icon className="teammate-view__user-icon" type="user" size="md" />
            <Text className="teammate-view__username" tag="span">
              {currentTeammate.username}
            </Text>
          </h1>
        </header>
      ) : null}

      <div>
        {user.id === currentTeammate.id && (
          <Text size="sm">
            <Text className="teammate-view__message" tag="span" size="sm">
              This is your space.
            </Text>
            Draft messages, list your to-dos, or keep links and files handy. You
            can also talk to yourself here, but please bear in mind you’ll have
            to supply both sides of the conversation.
          </Text>
        )}

        {currentTeammate.id ? (
          <Text size="sm">
            This is the very beginning of your direct message history with
            <Text
              className="teammate-view__message teammate-view__message--margin-left"
              tag="span"
              size="sm"
            >
              {currentTeammate.username}
            </Text>
          </Text>
        ) : null}
      </div>
    </section>
  );
};

export default TeammateView;
