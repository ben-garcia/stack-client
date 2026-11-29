import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Button, ChannelInfo, Icon, TeammateInfo, Text } from 'components';
import { AppState } from 'store';
import { Channel } from 'store/channels/types';
import { openChannelDetails } from 'store/channelDetails';
import { openMobileSidebar } from 'store/mobileSidebar';
import { Teammate } from 'store/teammates';
import { WorkspaceInfoProps } from './types';
import './styles.scss';

const WorkspaceInfo: React.FC<WorkspaceInfoProps> = ({ className = '' }) => {
  const dispatch = useDispatch();
  const {
    channelDetails,
    currentChannel,
    currentTeammate,
    viewport,
  } = useSelector((state: AppState) => ({
    channelDetails: state.channelDetails,
    currentChannel: state.currentChannel,
    currentTeammate: state.currentTeammate,
    viewport: state.viewport,
  }));
  const classesToAdd = [className.trim(), 'workspace-info']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classesToAdd}>
      {(viewport.isPhone || viewport.isTablet) && (
        <Button
          ariaLabel="Open sidebar menu"
          className="workspace-info__hamburger-button"
          color="transparent"
          onClick={() => dispatch(openMobileSidebar())}
          title="Open sidebar menu"
        >
          <Icon color="black" size="sm" type="hamburger-menu" />
        </Button>
      )}

      {currentChannel.id && !currentTeammate.id ? (
        <ChannelInfo channel={currentChannel as Channel} />
      ) : null}

      {currentTeammate.id && !currentChannel.id ? (
        <TeammateInfo
          currentTeammate={currentTeammate as Teammate}
          className="workspace-info__inner"
        />
      ) : null}

      {currentChannel.id && !currentTeammate.id && !channelDetails.isOpen ? (
        <div className="workspace-info__container">
          <Button
            ariaLabel="Show channel details"
            className="workspace-info__details-button"
            color="transparent"
            onClick={() => dispatch(openChannelDetails())}
            title="Show channel details"
          >
            <Icon
              className="workspace-info__details-button__icon"
              type="info"
              size="sm"
            />

            <Text
              className="workspace-info__details-button__text"
              tag="span"
              size="sm"
            >
              Details
            </Text>
          </Button>
        </div>
      ) : null}
    </div>
  );
};

export default WorkspaceInfo;
