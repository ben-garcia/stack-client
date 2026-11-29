import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Dispatch } from 'redux';

import { Button, CreateChannelForm, Icon, Modal, Text } from 'components';
import useRovingTabIndex from 'hooks/useRovingTabIndex';
import { AppState } from 'store';
import { getCurrentChannel } from 'store/channel';
import { Channel } from 'store/channels';
import { clearDirectMessages } from 'store/directMessages';
import { requestChannelMembers } from 'store/members';
import { requestChannelMessages } from 'store/channelMessages';
import { closeMobileSidebar } from 'store/mobileSidebar';
import { getCurrentTeammate } from 'store/teammate';
import { ChannelListProps } from './types';
import './styles.scss';

const ChannelList: React.FC<ChannelListProps> = ({ className = '' }) => {
  const dispatch: Dispatch = useDispatch();
  const { channels, currentChannel, mobileSidebarIsOpen } = useSelector(
    (state: AppState) => ({
      channels: state.channels.list,
      currentChannel: state.currentChannel,
      mobileSidebarIsOpen: state.mobileSidebarIsOpen,
    })
  );

  const { buttonRefs, focusedIndex, handleKeyDown } = useRovingTabIndex(
    channels,
    currentChannel as Channel
  );
  const [createChannelFormIsOpen, setCreateChannelFormIsOpen] = useState<
    boolean
  >(false);
  const classesToAdd = ['channel-list', className?.trim()]
    .filter(Boolean)
    .join(' ');

  const saveChannel = (channel: Channel) => {
    // make sure it's not calling the function with the current channel
    if (currentChannel.id === channel.id) return;
    // save current channel id to be used on page reload
    localStorage.setItem('currentChannel', JSON.stringify(channel));
    // dispatch action to change the store
    dispatch(getCurrentChannel(channel));
    // Set current member id to 0
    // so it isn't active
    dispatch(getCurrentTeammate({ id: 0, username: '' }));
    // delete current teammate from local storage too
    localStorage.removeItem('currentTeammate');
    // Get all current channel's members
    dispatch(requestChannelMembers());
    // Get all current channel's messages
    dispatch(requestChannelMessages());
    // Clear direct messages
    dispatch(clearDirectMessages());
  };

  return (
    <section aria-labelledby="channels-heading" className={classesToAdd}>
      <div className="channel-list__header">
        <header>
          <h2 id="channels-heading" className="channel-list__heading">
            Channels
          </h2>
        </header>

        <Button
          ariaLabel="Create a new Channel"
          className="channel-list__add-channel-cta"
          color="transparent"
          onClick={() => setCreateChannelFormIsOpen(true)}
          title="Create a new Channel"
        >
          <Icon type="plus" color="white" size="sm" />
        </Button>
      </div>

      <div
        aria-labelledby="channels-heading"
        aria-orientation="vertical"
        className="channel-list__items"
        role="listbox"
      >
        {channels.map((c, i) => (
          <Button
            ariaLabel={`${c.name}, ${c.private ? 'private' : 'public'} channel`}
            ariaSelected={c.id === currentChannel.id}
            className="channel-list__item"
            color="transparent"
            key={c.id}
            onClick={() => {
              if (mobileSidebarIsOpen) dispatch(closeMobileSidebar());
              saveChannel(c);
            }}
            onKeyDown={e => handleKeyDown(e, i)}
            ref={(el: HTMLButtonElement | null) => {
              buttonRefs.current[i] = el;
            }}
            role="option"
            tabIndex={focusedIndex === i ? 0 : -1}
            title={`${c.name}, ${c.private ? 'private' : 'public'} channel`}
          >
            <Icon
              className="channel-list__icon-hash"
              color="white"
              type={c.private ? 'lock' : 'hash'}
              size="xm"
            />

            <Text className="channel-list__channel-name" tag="span" size="sm">
              {c.name}
            </Text>
          </Button>
        ))}
      </div>

      {createChannelFormIsOpen && (
        <Modal
          header="Create a Channel"
          size="sm"
          onClose={() => setCreateChannelFormIsOpen(false)}
        >
          <CreateChannelForm
            createChannelFormIsOpen={setCreateChannelFormIsOpen}
          />
        </Modal>
      )}
    </section>
  );
};

export default ChannelList;
