import { InvalidValueException } from "./exceptions/invalid-value-exception";

export function trimSpace(string: string) {
  const value = string.replace(/^ +| +$/g, ' ')
  if (value === ' ') {
    return '';
  }
  return value;
}

export function getTrimmedData(data: string, startPosition: number, length?: number) {
  if (length === undefined) {
    return data.substring(startPosition).trim();
  }
  return data.substring(startPosition, startPosition + length).trim();
}

export function formatDateString(dateCoda: string) {
  return "20" + dateCoda.substring(4, 6) + "-" + dateCoda.substring(2, 4) + "-" + dateCoda.substring(0, 2);
}

export function validateStringLength(value: string, expectedLength: number, typeName: string) {
  if (value.length !== expectedLength) {
    throw new InvalidValueException(typeName, value, `Should be ${expectedLength} long`);
  }
}

export function validateStringMultipleLengths(value: string, expectedLengthArray: number[], typeName: string) {
  if (!expectedLengthArray.includes(value.length)) {
    throw new InvalidValueException(typeName, value, `Length not valid`);
  }
}

export function validateStringDigitOnly(value: string, typeName: string) {
  if (!/^\d+$/.test(value)) {
    throw new InvalidValueException(typeName, value, `Should contain only numeric values`);
  }
}