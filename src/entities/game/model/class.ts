import type {Tuple} from "../../../shared/types/custom";
import type {Cell} from "../../cell/model/class.ts";
import type {Side} from "../../side/model/class.ts";

export class Game {
  field!: Tuple<Tuple<Cell, 5>, 5>;
  sides!: Tuple<Side, 2>;

  generateField() {

  }


}