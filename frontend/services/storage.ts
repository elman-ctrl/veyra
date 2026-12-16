import type { Bag } from "../types";
export function storeBag(cart: Bag) {
  localStorage.setItem("veyra-bag", JSON.stringify(cart));
}
