import type {CellColorActionType, CellColorType} from "./types.ts";

export class CellColor {
  color: CellColorType;
  action: CellColorActionType

  constructor(color: CellColorType, action: CellColorActionType) {
    this.color = color;
    this.action = action;
  }
}