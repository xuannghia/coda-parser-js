import { bench, describe } from 'vitest';
import { parse } from '../src/index';
import * as fs from 'fs';
import * as path from 'path';

// Helper function to load sample files
function loadSample(sampleFile: string): string {
  const filePath = path.join(__dirname, 'samples', sampleFile);
  return fs.readFileSync(filePath, 'utf8');
}

describe('Parser Performance Benchmarks', () => {
  // Individual file benchmarks
  describe('Individual File Benchmarks', () => {
    const samples = [
      { file: 'sample1.cod', size: 'large', lines: 23 },
      { file: 'sample2.cod', size: 'medium', lines: 17 },
      { file: 'sample3.cod', size: 'small', lines: 7 },
      { file: 'sample4.cod', size: 'small', lines: 10 },
      { file: 'sample5.cod', size: 'medium', lines: 15 },
      { file: 'sample6.cod', size: 'medium', lines: 17 },
      { file: 'sample7.cod', size: 'large', lines: 21 },
      { file: 'sample8.cod', size: 'small', lines: 7 },
      { file: 'sample9.cod', size: 'small', lines: 9 },
      { file: 'sample10.cod', size: 'medium', lines: 16 },
      { file: 'sample11.cod', size: 'small', lines: 6 },
    ];

    samples.forEach(({ file, size, lines }) => {
      bench(`parse ${file} (${size}, ${lines} lines)`, () => {
        const content = loadSample(file);
        parse(content);
      }, {
        time: 1000, // 1 second per benchmark
        iterations: 100,
      });
    });
  });

  // File size category benchmarks
  describe('File Size Category Benchmarks', () => {
    const smallFiles = ['sample3.cod', 'sample4.cod', 'sample8.cod', 'sample11.cod'];
    const mediumFiles = ['sample2.cod', 'sample5.cod', 'sample6.cod', 'sample10.cod'];
    const largeFiles = ['sample1.cod', 'sample7.cod'];

    bench('small files (≤10 lines)', () => {
      smallFiles.forEach(file => {
        const content = loadSample(file);
        parse(content);
      });
    }, {
      time: 2000,
      iterations: 50,
    });

    bench('medium files (15-17 lines)', () => {
      mediumFiles.forEach(file => {
        const content = loadSample(file);
        parse(content);
      });
    }, {
      time: 2000,
      iterations: 50,
    });

    bench('large files (≥20 lines)', () => {
      largeFiles.forEach(file => {
        const content = loadSample(file);
        parse(content);
      });
    }, {
      time: 2000,
      iterations: 50,
    });
  });

  // Stress test benchmarks
  describe('Stress Tests', () => {
    bench('parse large file multiple times', () => {
      const content = loadSample('sample1.cod');
      for (let i = 0; i < 10; i++) {
        parse(content);
      }
    }, {
      time: 3000,
      iterations: 30,
    });

    bench('parse mixed file sizes', () => {
      const files = ['sample1.cod', 'sample3.cod', 'sample5.cod', 'sample11.cod'];
      files.forEach(file => {
        const content = loadSample(file);
        parse(content);
      });
    }, {
      time: 2000,
      iterations: 100,
    });
  });
});
