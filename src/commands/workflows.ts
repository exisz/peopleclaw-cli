import { Command } from 'commander';
import { notImplemented } from '../lib/api.js';

export function registerWorkflows(program: Command): void {
  const wf = program.command('workflows').description('Manage workflows');

  wf.command('list')
    .description('List all workflows')
    .action(() => notImplemented('workflows list'));

  wf.command('get <id>')
    .description('Get workflow details by id')
    .action((id: string) => notImplemented(`workflows get ${id}`));
}
