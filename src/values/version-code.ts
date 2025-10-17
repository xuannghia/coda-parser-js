import { validateStringLength } from "../helpers";

export class VersionCode {
  constructor(readonly value: string) {
    validateStringLength(this.value, 1, "VersionCode");
  }
}
