"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Aggressive = void 0;
const Aggression_1 = require("../Aggression");
const LeaderScale_1 = require("@civ-clone/core-civilization/LeaderScale");
const TraitPlace_1 = require("@civ-clone/core-civilization/TraitPlace");
const TraitPlaceRegistry_1 = require("@civ-clone/core-civilization/TraitPlaceRegistry");
class Aggressive extends Aggression_1.default {
    constructor(LeaderType) {
        super(LeaderType, 1);
    }
}
exports.Aggressive = Aggressive;
// Where a leader with it stands, for whatever asks `leaderPlace`.
TraitPlaceRegistry_1.instance.register(new TraitPlace_1.default(Aggressive, LeaderScale_1.AggressionScale, 1));
exports.default = Aggressive;
//# sourceMappingURL=Aggressive.js.map