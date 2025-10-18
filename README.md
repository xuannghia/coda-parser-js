# CODA Parser JS

[![npm](https://img.shields.io/npm/v/coda-parser-js.svg)](https://www.npmjs.com/package/coda-parser-js)
[![download](https://img.shields.io/npm/dt/coda-parser-js.svg)](https://www.npmjs.com/package/coda-parser-js)
[![bundlephobia](https://img.shields.io/bundlephobia/minzip/coda-parser-js.svg)](https://bundlephobia.com/package/coda-parser-js)

A simple TypeScript/JavaScript parser for Belgian CODA banking files.

## Installation

```bash
npm install coda-parser-js
# or
pnpm add coda-parser-js
# or
yarn add coda-parser-js
```

## Usage

### Parse from String

```typescript
import { parse } from 'coda-parser-js'
import fs from 'fs'

const codaContent = fs.readFileSync('coda-file.cod', 'utf8')
const statements = parse(codaContent)

// Access statement data
statements.forEach(statement => {
  console.log('Account:', statement.account.number)
  console.log('Balance:', statement.initialBalance, '->', statement.newBalance)
  console.log('Transactions:', statement.transactions.length)
  
  statement.transactions.forEach(transaction => {
    console.log(`  ${transaction.transactionDate}: ${transaction.amount}`)
    console.log(`  From: ${transaction.account.name}`)
    console.log(`  Message: ${transaction.message}`)
  })
})
```

## Credits

Based on the PHP implementation by [wimverstuyf/php-coda-parser](https://github.com/wimverstuyf/php-coda-parser).
