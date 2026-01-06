import type {SideColorType} from "../../side/model/types.ts";

export type CellColorType = SideColorType | 'grey' | 'black';

export type CellColorActionType =  'check-player-color' | 'lose' | 'pass';
