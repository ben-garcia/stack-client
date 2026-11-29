import React, { FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Dispatch } from 'redux';

import {
  AddPeople,
  Button,
  EditChannelDescription,
  Icon,
  Modal,
  Text,
} from 'components';
import { AppState } from 'store';
import { closeAddPeopleModal, openAddPeopleModal } from 'store/addPeopleModal';
import {
  closeEditChannelDescriptionModal,
  openEditChannelDescriptionModal,
} from 'store/editChannelDescriptionModal';
import { printFormattedDate } from 'utils';
import { ChannelViewProps } from './types';
import './styles.scss';

const ChannelView: FC<ChannelViewProps> = ({ className = '' }) => {
  const dispatch: Dispatch = useDispatch();
  const {
    addPeopleModalIsOpen,
    currentChannel,
    editChannelDescriptionModalIsOpen,
  } = useSelector((state: AppState) => ({
    addPeopleModalIsOpen: state.addPeopleModalIsOpen,
    currentChannel: state.currentChannel,
    editChannelDescriptionModalIsOpen: state.editChannelDescriptionModalIsOpen,
  }));
  const classesToAdd = ['channel-view', className?.trim()]
    .filter(Boolean)
    .join(' ');

  return (
    <section aria-labelledby="channel-view-heading" className={classesToAdd}>
      <header>
        <h1 id="channel-view-heading">
          <Icon className="channel-view__hash-icon" type="hash" size="xm" />
          <Text className="channel-view__header" tag="span">
            {currentChannel.name}
          </Text>
        </h1>
      </header>

      <div>
        <Text tag="div">
          You created this channel on
          <time
            className="channel-view__date-created"
            dateTime={currentChannel.createdAt?.split('T')[0]}
          >
            {`${printFormattedDate(currentChannel.createdAt!)}.`}
          </time>
          This is the very beginning of the
          <Text className="channel-view__channel-name" tag="div">
            <Icon className="channel-view__icon-hash" type="hash" size="sm" />
            <Text tag="span">{currentChannel.name}</Text>
          </Text>
          {currentChannel.description && (
            <div className="channel-view__description">
              Description:
              <Text className="channel-view__description" tag="span">
                {currentChannel.description}
              </Text>
              (
              <Button
                className="channel-view__edit-desc-cta"
                color="transparent"
                title="Edit Channel Description"
                onClick={() => dispatch(openEditChannelDescriptionModal())}
              >
                <Text tag="span" size="sm">
                  edit
                </Text>
              </Button>
              )
              {editChannelDescriptionModalIsOpen && (
                <Modal
                  header="Edit channel description"
                  size="md"
                  onClose={() => dispatch(closeEditChannelDescriptionModal())}
                >
                  <EditChannelDescription value={currentChannel?.description} />
                </Modal>
              )}
            </div>
          )}
        </Text>

        <div className="channel-view__add-people">
          <Icon className="channel-view__icon-user" type="user" size="xm" />
          <Button
            className="channel-view__add-people-cta"
            type="button"
            color="transparent"
            onClick={() => dispatch(openAddPeopleModal())}
            title="Add people to channel."
          >
            <Text tag="span" size="xm">
              Add people
            </Text>
          </Button>
          {addPeopleModalIsOpen && (
            <Modal
              header="Add People"
              size="md"
              onClose={() => dispatch(closeAddPeopleModal())}
            >
              <AddPeople />
            </Modal>
          )}
        </div>
      </div>
    </section>
  );
};

export default ChannelView;
