import Aggression from '../Aggression';
import Leader from '@civ-clone/core-civilization/Leader';
import { AggressionScale } from '@civ-clone/core-civilization/LeaderScale';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';
import { instance as traitPlaceRegistryInstance } from '@civ-clone/core-civilization/TraitPlaceRegistry';

export class Friendly extends Aggression {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0);
  }
}

// Where a leader with it stands, for whatever asks `leaderPlace`.
traitPlaceRegistryInstance.register(
  new TraitPlace(Friendly, AggressionScale, -1)
);

export default Friendly;
