import React from 'react';
import {RemotionRoot} from './Root';
import {V2Root} from './v2/V2Root';

export const AllRoot: React.FC = () => (
  <>
    <RemotionRoot />
    <V2Root />
  </>
);
