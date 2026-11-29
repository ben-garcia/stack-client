import React, { FC } from 'react';
import { useSelector } from 'react-redux';

import { Icon, Text } from 'components';
import { AppState } from 'store';
import { Teammate } from 'store/teammates';
import { TeammateInfoProps } from './types';
import './styles.scss';

const TeammateInfo: FC<TeammateInfoProps> = ({
  currentTeammate,
  className = '',
}) => {
  const { teammates, user } = useSelector((state: AppState) => ({
    teammates: state.teammates.list,
    user: state.user,
  }));
  const classesToAdd = [className.trim(), 'teammate-info']
    .filter(Boolean)
    .join(' ');
  let teammate: Teammate | undefined;
  if (currentTeammate) {
    // get the current teammate including the active state
    teammate = teammates.find((t: Teammate) => t.id === currentTeammate.id);
  }

  return (
    <section className={classesToAdd}>
      <Text tag="div" className="teammate-info__name">
        {teammate?.username}
        {user.username === teammate?.username ? (
          <Text className="teammate-info__optional-info" tag="span">
            (you)
          </Text>
        ) : null}
      </Text>

      <div>
        <Icon
          type="circle"
          color={teammate?.active ? 'green' : 'black'}
          size="xm"
          className={
            teammate?.active || teammate?.id === user.id
              ? 'teammate-info__icon-circle teammate-info__icon-circle--active'
              : 'teammate-info__icon-circle'
          }
        />

        <Text className="teammate-info__status" tag="span" size="xm">
          {teammate?.active || teammate?.id === user.id ? (
            <>Active</>
          ) : (
            <>Away</>
          )}
        </Text>
      </div>
    </section>
  );
};

export default TeammateInfo;
