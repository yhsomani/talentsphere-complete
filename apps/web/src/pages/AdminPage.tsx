// Registry: F-17.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { formatDateTime, sayCode } from '../lib/format.js';
import { useSession } from '../lib/SessionContext.js';
import {
  Button,
  ConfirmDialog,
  Empty,
  Facts,
  Input,
  LoadError,
  Loading,
  LongList,
  Notice,
  Page,
  Section,
  Select,
  Status,
} from '../components/ui/index.js';
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';
import { useAction } from '../hooks/useAction.js';

type UserStatus = 'active' | 'suspended' | 'deactivated';

interface AdminUser {
  id: string;
  email: string;
  roles: string[];
  status: UserStatus;
  createdAt: string;
}

interface AuditLog {
  id?: string;
  eventName: string;
  actorId?: string;
  targetId?: string;
  targetType?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

interface Diagnostics {
  status: string;
  database: string;
  queue: string;
  inMaintenance: boolean;
  uptimeSeconds: number;
  registeredUsersCount: number;
  activeJobsCount: number;
  evaluatedAt: string;
}

interface HealthResponse {
  diagnostics: Diagnostics;
  persistence: { coreLoop: string; note: string };
}

const STATUS_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
  { value: '', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'deactivated', label: 'Deactivated' },
];

const NEXT_STATUS: Record<UserStatus, { to: UserStatus; label: string }[]> = {
  active: [{ to: 'suspended', label: 'Suspend' }],
  suspended: [{ to: 'active', label: 'Reactivate' }],
  // Two platform admins have to agree on this (BR-068).
  deactivated: [{ to: 'active', label: 'Lift ban' }],
};

const DIALOG = {
  suspend: {
    title: 'Suspend',
    confirm: 'Suspend user',
    effect:
      'Their account is restricted until an admin reactivates it or an appeal is accepted. They see your reason and can appeal for 14 days. To ban someone, decide a report in Moderation with a second admin.',
  },
  reactivate: {
    title: 'Reactivate',
    confirm: 'Reactivate user',
    effect: 'Their account gets normal access back.',
  },
  liftBan: {
    title: 'Lift the ban on',
    confirm: 'Lift ban',
    effect:
      'Lifting a ban takes two platform admins. If you are the first, your request is recorded and a second platform admin has 24 hours to lift the ban here. If you are the second, their account gets normal access back now.',
  },
};

export const AdminPage: React.FC = () => {
  usePageMeta('Admin console', 'Manage users, review the audit log and check system health.');
  // The server enforces this on every route; the page also refuses to send admin requests
  // (or draw the console) for anyone the session does not confirm as a platform admin.
  const session = useSession();
  const isAdmin =
    session.status === 'ready' && Boolean(session.user?.roles.includes('platform_admin'));

  const [search, setSearch] = useState('');
  // What is asked of the server: the search box once typing pauses.
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  // null: not answered yet, which is not the same as an empty list.
  const [users, setUsers] = useState<AdminUser[] | null>(null);
  const [usersBusy, setUsersBusy] = useState(false);
  const [usersError, setUsersError] = useState<string | null>(null);
  // Only the latest search may answer: a slow older one must not overwrite it.
  const usersRequest = useRef(0);

  const [change, setChange] = useState<{ user: AdminUser; to: UserStatus } | null>(null);
  const [reason, setReason] = useState('');
  const [reasonError, setReasonError] = useState<string | undefined>();
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const { run, isPending } = useAction();

  const [logs, setLogs] = useState<AuditLog[] | null>(null);
  const [logsError, setLogsError] = useState<string | null>(null);

  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [maintenanceReason, setMaintenanceReason] = useState('');
  const [maintenanceError, setMaintenanceError] = useState<string | null>(null);
  const [maintenanceNotice, setMaintenanceNotice] = useState<string | null>(null);
  const [confirmingMaintenance, setConfirmingMaintenance] = useState(false);

  const loadUsers = useCallback(async () => {
    const params = new URLSearchParams();
    if (query) params.set('search', query);
    if (statusFilter) params.set('status', statusFilter);
    const request = ++usersRequest.current;
    setUsersBusy(true);
    try {
      const res = await apiJson<{ users: AdminUser[] }>(`/api/v1/admin/users?${params.toString()}`);
      if (request !== usersRequest.current) return;
      setUsers(res.users);
      setUsersError(null);
    } catch (err) {
      if (request === usersRequest.current) setUsersError(errorMessage(err));
    } finally {
      if (request === usersRequest.current) setUsersBusy(false);
    }
  }, [query, statusFilter]);

  const loadLogs = useCallback(async () => {
    try {
      const res = await apiJson<{ logs: AuditLog[] }>('/api/v1/admin/audit-logs?limit=50');
      setLogs(res.logs);
      setLogsError(null);
    } catch (err) {
      setLogsError(errorMessage(err));
    }
  }, []);

  const loadHealth = useCallback(async () => {
    try {
      setHealth(await apiJson<HealthResponse>('/api/v1/admin/health-diagnostics'));
      setHealthError(null);
    } catch (err) {
      setHealthError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (isAdmin) void loadUsers();
  }, [isAdmin, loadUsers]);

  useEffect(() => {
    if (!isAdmin) return;
    void loadLogs();
    void loadHealth();
  }, [isAdmin, loadLogs, loadHealth]);

  const askStatusChange = (user: AdminUser, to: UserStatus) => {
    setReason('');
    setReasonError(undefined);
    setActionError(null);
    setActionNotice(null);
    setChange({ user, to });
  };

  const changeStatus = async () => {
    if (!change) return;
    const { user, to } = change;
    if (reason.trim().length < 3) {
      setReasonError('Enter a reason of at least 3 characters.');
      document.getElementById('admin-reason')?.focus();
      return;
    }
    setReasonError(undefined);
    setActionError(null);
    await run('status', async () => {
      try {
        const res = await apiJson<{ pendingApproval?: boolean }>(
          `/api/v1/admin/users/${user.id}/status`,
          {
            method: 'PATCH',
            body: JSON.stringify({ status: to, reason: reason.trim() }),
          }
        );
        await Promise.all([loadUsers(), loadLogs()]);
        setChange(null);
        setReason('');
        setActionNotice(
          res.pendingApproval
            ? `${user.email} is still banned. A second platform admin has to lift the ban here within 24 hours.`
            : `${user.email} is now ${to}.`
        );
      } catch (err) {
        setActionError(errorMessage(err));
      }
    });
  };

  const toggleMaintenance = (inMaintenance: boolean) =>
    run('maintenance', async () => {
      setMaintenanceError(null);
      setMaintenanceNotice(null);
      try {
        await apiJson('/api/v1/admin/maintenance', {
          method: 'POST',
          body: JSON.stringify({
            inMaintenance,
            reason: maintenanceReason.trim() || undefined,
          }),
        });
        await Promise.all([loadHealth(), loadLogs()]);
        setConfirmingMaintenance(false);
        setMaintenanceReason('');
        setMaintenanceNotice(`Maintenance mode is ${inMaintenance ? 'on' : 'off'}.`);
      } catch (err) {
        setMaintenanceError(errorMessage(err));
      }
    });

  const durable = health?.persistence.coreLoop === 'postgres';

  if (session.status === 'loading') return <Loading label="Loading…" />;
  if (session.status === 'error') {
    return (
      <Page title="Admin console" width="narrow">
        <SessionErrorNotice />
      </Page>
    );
  }
  if (!isAdmin) {
    return (
      <div data-testid="admin-forbidden">
        <Page title="Admin console" width="narrow">
          <Notice tone="error">
            The admin console is only available to platform administrators.
          </Notice>
        </Page>
      </div>
    );
  }

  const diag = health?.diagnostics;
  const text =
    change?.to === 'suspended'
      ? DIALOG.suspend
      : change?.user.status === 'deactivated'
        ? DIALOG.liftBan
        : DIALOG.reactivate;

  return (
    <div data-testid="admin-page">
      <Page
        title="Admin console"
        lead="Platform administration. Every change here is written to the audit log."
      >
        <Section title="Users" first>
          <div className="stack">
            <div className="inset fields fields--3">
              <Input
                id="admin-user-search"
                label="Search by email"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="admin-user-search"
              />
              <Select
                id="admin-status-filter"
                label="Status"
                value={statusFilter}
                options={STATUS_OPTIONS}
                onChange={(e) => setStatusFilter(e.target.value)}
              />
            </div>
            {actionNotice && (
              <Notice tone="success" takeFocus data-testid="admin-action-notice">
                {actionNotice}
              </Notice>
            )}
            {usersError && <LoadError message={usersError} onRetry={loadUsers} />}
            {/* Always in the page, so a new count is announced. */}
            <p className="row__meta" role="status" data-testid="admin-user-count">
              {usersBusy
                ? 'Searching…'
                : users && !usersError
                  ? `${users.length} user${users.length === 1 ? '' : 's'} listed.`
                  : ''}
            </p>

            {users === null ? (
              !usersError && <Loading label="Loading users…" />
            ) : users.length === 0 ? (
              !usersError &&
              !usersBusy && (
                <Empty as="h3" title="No users match">
                  Try a different email or status.
                </Empty>
              )
            ) : (
              <LongList name="users" items={users} className="rows">
                {(user) => (
                  <li key={user.id} className="row userrow" data-testid="admin-user-row">
                    <div>
                      <strong>{user.email}</strong>
                      <p className="row__meta">
                        {user.roles.map(sayCode).join(', ') || 'No roles'}. Joined{' '}
                        {formatDateTime(user.createdAt)}.
                      </p>
                    </div>
                    <Status tone={user.status === 'active' ? 'done' : 'stopped'}>
                      {STATUS_OPTIONS.find((o) => o.value === user.status)?.label ?? user.status}
                    </Status>
                    <div>
                      {NEXT_STATUS[user.status].map((action) => (
                        <Button
                          key={action.to}
                          size="sm"
                          variant={action.to === 'suspended' ? 'quiet-danger' : 'secondary'}
                          aria-label={`${action.label} ${user.email}`}
                          onClick={() => askStatusChange(user, action.to)}
                        >
                          {action.label}
                        </Button>
                      ))}
                    </div>
                  </li>
                )}
              </LongList>
            )}
          </div>
        </Section>

        <Section
          title="System health"
          actions={
            <Button
              size="sm"
              loading={isPending('health')}
              onClick={() => void run('health', loadHealth)}
            >
              Refresh health
            </Button>
          }
        >
          <div className="stack">
            {healthError && <LoadError message={healthError} onRetry={loadHealth} />}
            {!diag && !healthError && <Loading label="Loading system health…" />}
            {diag && (
              <>
                <Facts
                  items={[
                    { label: 'Status', value: sayCode(diag.status) },
                    { label: 'Database', value: sayCode(diag.database) },
                    { label: 'Queue', value: sayCode(diag.queue) },
                    { label: 'Maintenance mode', value: diag.inMaintenance ? 'On' : 'Off' },
                    { label: 'Registered users', value: diag.registeredUsersCount },
                    { label: 'Background tasks waiting or running', value: diag.activeJobsCount },
                    {
                      label: 'Data storage',
                      value: durable ? 'PostgreSQL' : 'Memory only',
                    },
                  ]}
                />
                <p className="prose small">
                  {durable
                    ? 'Some features still keep their data in memory only, and lose it when the server restarts.'
                    : 'All data is lost when the server restarts.'}
                </p>
              </>
            )}
            <div className="inline-form">
              <Input
                id="admin-maintenance-reason"
                label="Maintenance reason"
                optional
                value={maintenanceReason}
                maxLength={255}
                onChange={(e) => setMaintenanceReason(e.target.value)}
              />
              <Button
                variant={diag?.inMaintenance ? 'secondary' : 'danger'}
                loading={isPending('maintenance') && !confirmingMaintenance}
                onClick={() => {
                  if (diag?.inMaintenance) return void toggleMaintenance(false);
                  setMaintenanceError(null);
                  setMaintenanceNotice(null);
                  setConfirmingMaintenance(true);
                }}
                disabled={!diag}
                data-testid="admin-maintenance-toggle"
              >
                {diag?.inMaintenance ? 'Turn maintenance off' : 'Turn maintenance on'}
              </Button>
            </div>
            {maintenanceError && !confirmingMaintenance && (
              <Notice tone="error">{maintenanceError}</Notice>
            )}
            {maintenanceNotice && (
              <Notice tone="success" takeFocus data-testid="admin-maintenance-notice">
                {maintenanceNotice}
              </Notice>
            )}
          </div>
        </Section>

        <Section title="Audit log">
          {logsError && <LoadError message={logsError} onRetry={loadLogs} />}
          <p className="sr-only" role="status">
            {logs && !logsError
              ? `${logs.length} audit entr${logs.length === 1 ? 'y' : 'ies'} listed.`
              : ''}
          </p>
          {logs === null ? (
            !logsError && <Loading label="Loading the audit log…" />
          ) : logs.length === 0 ? (
            !logsError && (
              <Empty as="h3" title="No admin actions yet">
                Changes appear here as they happen.
              </Empty>
            )
          ) : (
            <ul className="rows" data-testid="admin-audit-list">
              {logs.map((log, index) => (
                <li
                  key={log.id ?? `${log.createdAt}-${index}`}
                  className="row row--tight"
                  data-testid="admin-audit-row"
                >
                  <p className="spread">
                    <strong>{sayCode(log.eventName.replace(/^auth\./, ''))}</strong>
                    <span className="row__meta">{formatDateTime(log.createdAt)}</span>
                  </p>
                  {Boolean(log.metadata?.reason) && (
                    <p className="row__meta">Reason: {String(log.metadata?.reason)}</p>
                  )}
                  {/* As stored, to search the log or the database with. */}
                  <p className="row__meta">
                    {log.eventName}
                    {log.targetId && `, target ${log.targetId}`}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </Page>

      <ConfirmDialog
        isOpen={change !== null}
        title={`${text.title} ${change?.user.email}?`}
        confirmLabel={text.confirm}
        danger={change?.to === 'suspended'}
        busy={isPending('status')}
        error={actionError}
        onClose={() => setChange(null)}
        onConfirm={() => void changeStatus()}
      >
        <p className="gap-below">{text.effect}</p>
        <Input
          id="admin-reason"
          label="Reason"
          value={reason}
          maxLength={500}
          error={reasonError}
          onChange={(e) => setReason(e.target.value)}
          hint={
            change?.to === 'suspended'
              ? 'Required, 3 to 500 characters. The person reads it, and it is stored with the audit entry.'
              : 'Required, 3 to 500 characters. Stored with the audit entry.'
          }
          data-testid="admin-reason"
        />
      </ConfirmDialog>

      <ConfirmDialog
        isOpen={confirmingMaintenance}
        title="Turn maintenance mode on?"
        confirmLabel="Turn maintenance on"
        danger
        busy={isPending('maintenance')}
        error={maintenanceError}
        onClose={() => setConfirmingMaintenance(false)}
        onConfirm={() => void toggleMaintenance(true)}
      >
        <p>
          People can still read and sign in, but changes outside this console are refused until
          maintenance is turned off here.
        </p>
      </ConfirmDialog>
    </div>
  );
};
