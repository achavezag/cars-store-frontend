import { MovementTypeEnum } from "../enums/movement-type";

export function getMovementLabel(type: number) {
  switch (type) {
    case MovementTypeEnum.Purchase:
      return "Purchase";
    case MovementTypeEnum.Sale:
      return "Sale";
    default:
      return "Unknown";
  }
}