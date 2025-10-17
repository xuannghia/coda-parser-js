import { trimSpace } from '../helpers';

export class Message {
  readonly value: string;

  constructor(value: string) {
    this.value = trimSpace(value);
  }
}