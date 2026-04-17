import { Command } from 'commander';
import { readConfig, updateConfig, getConfigPath } from '../lib/config.js';

export function registerConfig(program: Command): void {
  const cfg = program.command('config').description('Configure PeopleClaw CLI');

  cfg
    .command('set')
    .description('Set API endpoint and token')
    .option('--api-url <url>', 'PeopleClaw API base URL')
    .option('--token <token>', 'API token')
    .action((opts: { apiUrl?: string; token?: string }) => {
      const patch: Record<string, string> = {};
      if (opts.apiUrl) patch.apiUrl = opts.apiUrl;
      if (opts.token) patch.token = opts.token;
      if (Object.keys(patch).length === 0) {
        console.error('Provide at least one of --api-url or --token.');
        process.exit(1);
      }
      const next = updateConfig(patch);
      console.log(`Saved to ${getConfigPath()}`);
      console.log(JSON.stringify(redact(next), null, 2));
    });

  cfg
    .command('show')
    .description('Show current config')
    .action(() => {
      const c = readConfig();
      console.log(`Config file: ${getConfigPath()}`);
      console.log(JSON.stringify(redact(c), null, 2));
    });
}

function redact(c: { apiUrl?: string; token?: string }) {
  return {
    apiUrl: c.apiUrl || null,
    token: c.token ? `${c.token.slice(0, 4)}…${c.token.slice(-4)}` : null,
  };
}
