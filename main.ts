import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const [name] = readdirSync('/input');
const text = readFileSync('/input/' + name, 'utf8');
writeFileSync('/output/' + name.replace('in', 'out'), [...text].reverse().join('').split('\n').reverse().join('\n').replace(/([^\n])$/, '$1\n'));
