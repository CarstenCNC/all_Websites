import { build } from './build.mjs';

await build();
const { start } = await import('../server.mjs');
await start();
