import type {SideColorType} from "./types.ts";
import type {Player} from "../../player/model/class.ts";
import type {NonNullableArray} from "../../../shared/types/custom";

export class Side {
  color: SideColorType;
  masterPlayer: Player;
  slavePlayers: NonNullableArray<Player>

  constructor(color: SideColorType, masterPlayer: Player, slavePlayers: NonNullableArray<Player>) {
    this.color = color;
    this.masterPlayer = masterPlayer;
    this.slavePlayers = slavePlayers;
  }
}