import React, { useCallback, useEffect, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { formatDateTime } from '../lib/format.js';
import { useSession } from '../lib/SessionContext.js';
import {
  Button,
  Empty,
  Facts,
  Input,
  Loading,
  Notice,
  Page,
  Section,
  Select,
  Status,
} from '../components/ui/index.js';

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
  deactivated: [{ to: 'active', label: 'Reactivate' }],
};

export const AdminPage: React.FC = () => {
  usePageMeta('Admin console', 'Manage users, review the audit log and check system health.');
  // The server enforces this on every route; the page also refuses to send admin requests
  // (or draw the console) for anyone the session does not confirm as a platform admin.
  const session = useSession();
  const isAdmin =
    session.status === 'ready' && Boolean(session.user?.roles.includes('platform_admin'));

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [usersError, setUsersError] = useState<string | null>(null);

  const [reason, setReason] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [pendingUserId, setPendingUserId] = useState<string | null>(null);

  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [logsError, setLogsError] = useState<string | null>(null);

  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [maintenanceReason, setMaintenanceReason] = useState('');
  const [maintenanceError, setMaintenanceError] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (statusFilter) params.set('status', statusFilter);
    try {
      const res = await apiJson<{ users: AdminUser[] }>(`/api/v1/admin/users?${params.toString()}`);
      setUsers(res.users);
      setUsersError(null);
    } catch (err) {
      setUsersError(errorMessage(err));
    }
  }, [search, statusFilter]);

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
    if (isAdmin) void loadUsers();
  }, [isAdmin, loadUsers]);

  useEffect(() => {
    if (!isAdmin) return;
    void loadLogs();
    void loadHealth();
  }, [isAdmin, loadLogs, loadHealth]);

  const changeStatus = async (user: AdminUser, to: UserStatus) => {
    setActionError(null);
    setActionNotice(null);
    if (reason.trim().length < 3) {
      setActionError('Enter a reason of at least 3 characters before changing a user’s status.');
      return;
    }
    setPendingUserId(user.id);
    try {
      await apiJson(`/api/v1/admin/users/${user.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: to, reason: reason.trim() }),
      });
      setActionNotice(`${user.email} is now ${to}.`);
      await Promise.all([loadUsers(), loadLogs()]);
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setPendingUserId(null);
    }
  };

  const toggleMaintenance = async (inMaintenance: boolean) => {
    setMaintenanceError(null);
    try {
      await apiJson('/api/v1/admin/maintenance', {
        method: 'POST',
        body: JSON.stringify({
          inMaintenance,
          reason: maintenanceReason.trim() || undefined,
        }),
      });
      await Promise.all([loadHealth(), loadLogs()]);
    } catch (err) {
      setMaintenanceError(errorMessage(err));
    }
  };

  if (session.status === 'loading') return <Loading label="Loading…" />;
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
              <Input
                id="admin-reason"
                label="Reason for the next change"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                hint="Required, 3 to 500 characters. Stored with the audit entry."
                data-testid="admin-reason"
              />
            </div>
            {actionError && (
              <Notice tone="error" data-testid="admin-action-error">
                {actionError}
              </Notice>
            )}
            {actionNotice && (
              <Notice tone="success" data-testid="admin-action-notice">
                {actionNotice}
              </Notice>
            )}
            {usersError && <Notice tone="error">{usersError}</Notice>}

            {users.length === 0 && !usersError ? (
              <Empty as="h3" title="No users match">
                Try a different email or status.
              </Empty>
            ) : (
              <div className="table-scroll" tabIndex={0} role="region" aria-label="Users">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Email</th>
                      <th scope="col">Roles</th>
                      <th scope="col">Status</th>
                      <th scope="col">Joined</th>
                      <th scope="col">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} data-testid="admin-user-row">
                        <th scope="row">{user.email}</th>
                        <td>{user.roles.join(', ') || 'No roles'}</td>
                        <td>
                          <Status tone={user.status === 'active' ? 'done' : 'stopped'}>
                            {STATUS_OPTIONS.find((o) => o.value === user.status)?.label ??
                              user.status}
                          </Status>
                        </td>
                        <td>{formatDateTime(user.createdAt)}</td>
                        <td>
                          {NEXT_STATUS[user.status].map((action) => (
                            <Button
                              key={action.to}
                              size="sm"
                              disabled={pendingUserId === user.id}
                              aria-label={`${action.label} ${user.email}`}
                              onClick={() => void changeStatus(user, action.to)}
                            >
                              {action.label}
                            </Button>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Section>

        <Section
          title="System health"
          actions={
            <Button size="sm" onClick={() => void loadHealth()}>
              Refresh health
            </Button>
          }
        >
          <div className="stack">
            {healthError && <Notice tone="error">{healthError}</Notice>}
            {diag && (
              <>
                <Facts
                  items={[
                    { label: 'Status', value: diag.status },
                    { label: 'Database', value: diag.database },
                    { label: 'Queue', value: diag.queue },
                    { label: 'Maintenance mode', value: diag.inMaintenance ? 'On' : 'Off' },
                    { label: 'Registered users', value: diag.registeredUsersCount },
                    { label: 'Active jobs', value: diag.activeJobsCount },
                    { label: 'Persistence (core loop)', value: health?.persistence.coreLoop },
                  ]}
                />
                <p className="prose small">{health?.persistence.note}</p>
              </>
            )}
            <div className="inline-form">
              <Input
                id="admin-maintenance-reason"
                label="Maintenance reason"
                optional
                value={maintenanceReason}
                onChange={(e) => setMaintenanceReason(e.target.value)}
              />
              <Button
                variant={diag?.inMaintenance ? 'secondary' : 'danger'}
                onClick={() => void toggleMaintenance(!(diag?.inMaintenance ?? false))}
                disabled={!diag}
              >
                {diag?.inMaintenance ? 'Turn maintenance off' : 'Turn maintenance on'}
              </Button>
            </div>
            {maintenanceError && <Notice tone="error">{maintenanceError}</Notice>}
          </div>
        </Section>

        <Section title="Audit log">
          {logsError && <Notice tone="error">{logsError}</Notice>}
          {logs.length === 0 && !logsError ? (
            <Empty as="h3" title="No admin actions yet">
              Changes appear here as they happen.
            </Empty>
          ) : (
            <ul className="rows" data-testid="admin-audit-list">
              {logs.map((log, index) => (
                <li
                  key={log.id ?? `${log.createdAt}-${index}`}
                  className="row row--tight"
                  data-testid="admin-audit-row"
                >
                  <p className="spread">
                    <strong>{log.eventName}</strong>
                    <span className="row__meta">{formatDateTime(log.createdAt)}</span>
                  </p>
                  {(log.targetId || Boolean(log.metadata?.reason)) && (
                    <p className="row__meta">
                      {log.targetId && `Target ${log.targetId}. `}
                      {Boolean(log.metadata?.reason) && `Reason: ${String(log.metadata?.reason)}`}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Section>
      </Page>
    </div>
  );
};
