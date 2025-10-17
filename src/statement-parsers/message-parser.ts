import type { MessageLine } from '../lines/message-line';

export class MessageParser {
  parse(lines: MessageLine[]): string {
    const messageBuilder: string[] = [];

    for (const message of lines) {
      const trimmedContent = message.content.value.trim();
      if (trimmedContent && messageBuilder.length > 0) {
        messageBuilder.push(' ');
      }
      messageBuilder.push(trimmedContent);
    }

    return messageBuilder.join('');
  }
}