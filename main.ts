import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input')) {
      writeFileSync('/output/' + file.replace('in', 'out'), readFileSync('/input/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
}
