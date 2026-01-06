import type {RoleType} from "./types.ts";
import type {SideColorType} from "../../side/model/types.ts";

export class Player {
  id: number;
  name: string;
  side: SideColorType;
  role: RoleType;

  constructor(id: number, name: string, side: SideColorType, role: RoleType) {
    this.id = id;
    this.name = name;
    this.side = side;
    this.role = role;
  }
}