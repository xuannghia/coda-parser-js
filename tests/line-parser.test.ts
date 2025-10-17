import { describe, it, expect } from 'vitest';
import { LineParser } from '../src/line-parser';
import * as fs from 'fs';
import * as path from 'path';

function getSample(sampleFile: string): string[] {
  const filePath = path.join(__dirname, 'samples', sampleFile);
  const content = fs.readFileSync(filePath, 'utf8');
  return content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
}

describe('LineParser', () => {
  it('testSample1', () => {
    const parser = new LineParser();

    const result = parser.parse(getSample('sample5.cod'));

    expect(result).toHaveLength(16);
  });
});