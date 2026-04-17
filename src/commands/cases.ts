import { Command } from 'commander';
import { notImplemented } from '../lib/api.js';

export function registerCases(program: Command): void {
  const cases = program.command('cases').description('Manage workflow cases');

  cases
    .command('create')
    .description('Create a new case from a workflow')
    .requiredOption('--workflow <id>', 'Workflow id')
    .option('--input <json>', 'Initial input as JSON string')
    .action((opts: { workflow: string; input?: string }) =>
      notImplemented(`cases create --workflow ${opts.workflow}${opts.input ? ` --input ${opts.input}` : ''}`)
    );

  cases
    .command('get <id>')
    .description('Get case details and step history')
    .action((id: string) => notImplemented(`cases get ${id}`));

  cases
    .command('list')
    .description('List cases')
    .option('--status <status>', 'Filter by status')
    .action((opts: { status?: string }) =>
      notImplemented(`cases list${opts.status ? ` --status ${opts.status}` : ''}`)
    );

  cases
    .command('advance <id>')
    .description('Advance a human-in-the-loop step')
    .requiredOption('--step <stepId>', 'Step id to advance')
    .requiredOption('--action <action>', 'approve | reject')
    .option('--data <json>', 'Optional payload as JSON string')
    .action((id: string, opts: { step: string; action: string; data?: string }) =>
      notImplemented(
        `cases advance ${id} --step ${opts.step} --action ${opts.action}${opts.data ? ` --data ${opts.data}` : ''}`
      )
    );
}
