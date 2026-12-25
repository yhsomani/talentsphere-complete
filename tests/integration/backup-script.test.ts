/**
 * The nightly backup script (ADR-025) with stand-ins for docker, aws, age and
 * curl: the database copy leaves the host first, and an upload during the
 * files archive does not end the backup (GAP-378). The real tools are used in
 * the drill of deploy/oracle/RECOVERY.md.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const CHANGED = 'tar: ./resumes/new.pdf: file changed as we read it';

describe('deploy/oracle/backup.sh', () => {
  let root: string;
  const file = (...parts: string[]) => path.join(root, ...parts);
  const program = (name: string, body: string) =>
    fs.writeFileSync(file('bin', name), `#!/usr/bin/env bash\n${body}\n`, { mode: 0o755 });

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'ts-backup-'));
    fs.mkdirSync(file('deploy', 'oracle'), { recursive: true });
    fs.mkdirSync(file('bin'));
    fs.copyFileSync('deploy/oracle/backup.sh', file('deploy', 'oracle', 'backup.sh'));
    fs.writeFileSync(
      file('deploy', 'oracle', '.env'),
      [
        'BACKUP_AGE_RECIPIENT=age1example',
        'BACKUP_S3_URI=s3://bucket/prefix',
        'BACKUP_HEALTHCHECK_URL=https://check.example.test/id',
        '',
      ].join('\n')
    );
    // Both write to a log of what happened, in order.
    program('aws', 'echo "copied $(basename "${@: -2:1}")" >> "$LOG"');
    program('curl', 'echo "ping ${@: -1}" >> "$LOG"');
    program('age', 'cat');
    program(
      'docker',
      `if [[ "$*" == *pg_dump* ]]; then echo dump; exit 0; fi
echo archive
[[ -z "$TAR_SAYS" ]] || printf '%s\\n' "$TAR_SAYS" >&2
[[ -n "$CUT_OFF" ]] && exit 1
echo "tar ended with status $TAR_STATUS" >&2`
    );
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  const run = (tarStatus = 0, tarSays = '', cutOff = false) => {
    const log = file('log');
    const res = spawnSync('bash', [file('deploy', 'oracle', 'backup.sh')], {
      encoding: 'utf8',
      env: {
        PATH: `${file('bin')}:${process.env.PATH}`,
        BACKUP_DIR: file('out'),
        LOG: log,
        TAR_STATUS: String(tarStatus),
        TAR_SAYS: tarSays,
        CUT_OFF: cutOff ? '1' : '',
      },
    });
    const happened = fs
      .readFileSync(log, 'utf8')
      .trim()
      .split('\n')
      .map((line) =>
        line.replace(/-\d{8}T\d{6}Z/, '').replace('ping https://check.example.test/id', 'ping ')
      );
    // On Sundays every file is copied twice.
    const once = happened.filter((line, i) => line !== happened[i - 1]);
    return { status: res.status, stderr: res.stderr, once, left: fs.readdirSync(file('out')) };
  };
  const DUMP = 'copied talentsphere.dump.age';
  const FILES = 'copied talentsphere-files.tar.age';

  it('copies the database first, then the files, and reports success', () => {
    const night = run();
    expect(night.status, night.stderr).toBe(0);
    expect(night.once.map((line) => line.trim())).toEqual(['ping /start', DUMP, FILES, 'ping']);
  });

  it('keeps the files archive when files changed while it was made', () => {
    const says = [
      'time="2026-12-25T02:00:00Z" level=warning msg="The X variable is not set."',
      CHANGED,
      'tar: ./resumes/old.pdf: File removed before we read it',
    ].join('\n');
    const night = run(1, says);
    expect(night.status, night.stderr).toBe(0);
    expect(night.once).toContain(FILES);
  });

  it.each([
    ['tar could not read a file', 2, 'tar: ./a.pdf: Cannot open: Permission denied', false],
    ['one complaint is something else', 1, `${CHANGED}\ntar: ./b.pdf: Read error`, false],
    ['tar gives no reason', 1, '', false],
    ['docker ends before tar does', 1, CHANGED, true],
  ])('reports a failure, with the database already copied, when %s', (_why, ...tar) => {
    const night = run(...tar);
    expect(night.status).not.toBe(0);
    expect(night.once).toContain(DUMP);
    expect(night.once).not.toContain(FILES);
    expect(night.once).toContain('ping /fail');
    expect(night.once.map((line) => line.trim())).not.toContain('ping');
    expect(night.left.filter((name) => name.endsWith('.partial'))).toEqual([]);
  });

  it('reports a failure when the copy does not leave the host', () => {
    program('aws', 'exit 1');
    const night = run();
    expect(night.status).not.toBe(0);
    expect(night.once).toEqual(['ping /start', 'ping /fail']);
  });
});
