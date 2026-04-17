#!/usr/bin/env node
import { Command } from 'commander';
import { registerWorkflows } from './commands/workflows.js';
import { registerCases } from './commands/cases.js';
import { registerConfig } from './commands/config.js';

const program = new Command();

program
  .name('peopleclaw')
  .description('PeopleClaw CLI — Workflow engine for SMEs. Manage workflows, cases & human-in-the-loop steps.')
  .version('0.1.0');

registerWorkflows(program);
registerCases(program);
registerConfig(program);

program.parseAsync(process.argv).catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
