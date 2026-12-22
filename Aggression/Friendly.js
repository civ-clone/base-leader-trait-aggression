"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Friendly = void 0;
const Aggression_1 = require("../Aggression");
const LeaderScale_1 = require("@civ-clone/core-civilization/LeaderScale");
const TraitPlace_1 = require("@civ-clone/core-civilization/TraitPlace");
const TraitPlaceRegistry_1 = require("@civ-clone/core-civilization/TraitPlaceRegistry");
class Friendly extends Aggression_1.default {
    constructor(LeaderType) {
        super(LeaderType, 0);
    }
}
exports.Friendly = Friendly;
// Where a leader with it stands, for whatever asks `leaderPlace`.
TraitPlaceRegistry_1.instance.register(new TraitPlace_1.default(Friendly, LeaderScale_1.AggressionScale, -1));
exports.default = Friendly;
//# sourceMappingURL=Friendly.js.map