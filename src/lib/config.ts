import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';

export interface PeopleClawConfig {
  apiUrl?: string;
  token?: string;
}

const CONFIG_DIR = join(homedir(), '.peopleclaw');
const CONFIG_PATH = join(CONFIG_DIR, 'config.json');

export function getConfigPath(): string {
  return CONFIG_PATH;
}

export function readConfig(): PeopleClawConfig {
  if (!existsSync(CONFIG_PATH)) return {};
  try {
    return JSON.parse(readFileSync(CONFIG_PATH, 'utf8')) as PeopleClawConfig;
  } catch {
    return {};
  }
}

export function writeConfig(cfg: PeopleClawConfig): void {
  mkdirSync(dirname(CONFIG_PATH), { recursive: true });
  writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
}

export function updateConfig(patch: PeopleClawConfig): PeopleClawConfig {
  const next = { ...readConfig(), ...patch };
  writeConfig(next);
  return next;
}
