export class InvalidValueException extends Error {
  constructor(typeName: string, value: string, message: string) {
    super(`Value "${value}" is invalid for "${typeName}" (${message})`);
  }
}