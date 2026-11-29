import React, { FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Button, EditChannelTopic, Icon, Modal, Text } from 'components';
import { AppState } from 'store';
import { openChannelDetailsWithMembers } from 'store/channelDetails';
import {
  openEditChannelTopicModal,
  closeEditChannelTopicModal,
} from 'store/editChannelTopicModal';
import { ChannelInfoProps } from './types';
import './styles.scss';

const ChannelInfo: FC<ChannelInfoProps> = ({ channel, className = '' }) => {
  const dispatch = useDispatch();
  const {
    currentChannel,
    editChannelTopicModalIsOpen,
    membersSize,
  } = useSelector((state: AppState) => ({
    currentChannel: state.currentChannel,
    editChannelTopicModalIsOpen: state.editChannelTopicModalIsOpen,
    membersSize: state.members.list.length,
  }));
  const classesToAdd = ['channel-info', className?.trim()]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={classesToAdd}>
      <div className="channel-info__name">
        <Icon
          type={channel?.private ? 'lock' : 'hash'}
          color="black"
          size="xm"
          className="channel-info__icon-hash"
        />

        <Text tag="div" size="md">
          {channel?.name}
        </Text>
      </div>

      <div className="channel-info__inner">
        <div>
          <Button
            className="channel-info__members-button"
            color="transparent"
            onClick={() => dispatch(openChannelDetailsWithMembers())}
            title="View member list"
            type="button"
          >
            <Icon
              type="user"
              color="black"
              size="xm"
              className="channel-info__icon-user"
            />

            <Text tag="span" size="xm" className="channel-info__members-count">
              {membersSize}
            </Text>
          </Button>
        </div>

        <span aria-hidden="true" className="channel-info__seperator">
          |
        </span>

        <div className="channel-info__inner">
          <div className="channel-info__topic">
            {currentChannel?.topic ? (
              <Text tag="div" className="channel-info__topic" size="md">
                {currentChannel?.topic}
              </Text>
            ) : (
              <div>
                <Icon
                  type="pencil"
                  size="xm"
                  className="channel-info__icon-pencil"
                />

                <Text className="channel-info__topic" tag="span" size="sm">
                  Add a topic
                </Text>
              </div>
            )}
          </div>

          <Button
            ariaLabel="Edit channel topic"
            color="transparent"
            className="channel-info__edit-topic-cta"
            onClick={() => dispatch(openEditChannelTopicModal())}
            title="Edit channel topic"
          >
            (edit)
          </Button>
        </div>
      </div>

      {editChannelTopicModalIsOpen && (
        <Modal
          header="Edit channel topic"
          size="md"
          onClose={() => dispatch(closeEditChannelTopicModal())}
        >
          <EditChannelTopic value={channel?.topic} />
        </Modal>
      )}
    </section>
  );
};

export default ChannelInfo;
