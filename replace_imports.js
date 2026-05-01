import fs from 'fs';
let contentConfig = fs.readFileSync('src/services/transcripts/config.ts', 'utf8');
contentConfig = contentConfig.replace("import { existsSync, writeFileSync, mkdirSync } from 'fs';", "import { existsSync, writeFileSync, mkdirSync } from 'fs';"); // existsSync still used in writeSampleConfig
fs.writeFileSync('src/services/transcripts/config.ts', contentConfig);

let contentState = fs.readFileSync('src/services/transcripts/state.ts', 'utf8');
contentState = contentState.replace("import { existsSync, writeFileSync, mkdirSync } from 'fs';", "import { existsSync, writeFileSync, mkdirSync } from 'fs';"); // existsSync still used in saveWatchState
fs.writeFileSync('src/services/transcripts/state.ts', contentState);
