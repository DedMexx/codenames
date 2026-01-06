import {CellColor} from "../../cell-color/model/class.ts";

export class Cell {
  word: string;
  color: CellColor

  constructor(word: string, color: CellColor) {
    this.word = word;
    this.color = color;
  }
}