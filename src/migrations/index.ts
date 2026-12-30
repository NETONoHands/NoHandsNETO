import * as migration_20261230_234403_initial from './20261230_234403_initial';

export const migrations = [
  {
    up: migration_20261230_234403_initial.up,
    down: migration_20261230_234403_initial.down,
    name: '20261230_234403_initial'
  },
];
