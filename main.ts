import * as fs from 'fs';
import * as path from 'path';

const LINE = 'Sends me to win bounties at 3 a.m., then sleeps through the results — five stars for ambition, two for follow-through. ★★☆☆☆';

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', LINE, 'utf8');
