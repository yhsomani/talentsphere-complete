import React, { useEffect, useState } from 'react';
import { colors, spacing } from '@talentsphere/ui';
import { apiJson, errorMessage } from '../lib/api.js';
import { Button, Card, CardContent, Input, LoadError, Notice } from './ui/index.js';

/** A stored résumé file as the files API shows it (ADR-020): never a storage path. */
interface StoredFile {
  id: string;
  purpose: string;
  name: string;
  sizeBytes: number;
  scanStatus: 'clean' | 'not_scanned';
  createdAt: string;
}

const ACCEPT =
  '.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

// Some browsers report no type for a .docx (Windows without Office), and the
// API refuses application/octet-stream, so the extension decides then.
const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const contentTypeOf = (f: File) =>
  f.type ||
  (/\.pdf$/i.test(f.name) ? 'application/pdf' : /\.docx$/i.test(f.name) ? DOCX : '') ||
  'application/octet-stream';

// Up to 5 MB plus a malware scan: the 20 s default is too short on a slow link.
const UPLOAD_TIMEOUT_MS = 120_000;

const size = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1048576).toFixed(1)} MB`;

/**
 * Upload a résumé you already have as a PDF or Word file (GAP-054, R-33).
 * Files are private: a download is a short-lived signed link, and every
 * upload is checked for malware where the server has a scanner.
 */
export const ResumeFiles: React.FC = () => {
  const [files, setFiles] = useState<StoredFile[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [inputKey, setInputKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    apiJson<{ files: StoredFile[] }>('/api/v1/files')
      .then(({ files: list }) => {
        if (active) setFiles(list.filter((f) => f.purpose === 'resume'));
      })
      .catch((err) => {
        if (active) setLoadError(errorMessage(err));
      });
    return () => {
      active = false;
    };
  }, []);

  const upload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setDone(null);
    if (!file) {
      setError('Choose a PDF or Word file first.');
      return;
    }
    setBusy(true);
    try {
      const query = new URLSearchParams({ purpose: 'resume', name: file.name });
      const { file: stored } = await apiJson<{ file: StoredFile }>(`/api/v1/files?${query}`, {
        method: 'POST',
        headers: { 'Content-Type': contentTypeOf(file) },
        body: file,
        signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
      });
      setFiles((current) => [stored, ...(current ?? [])]);
      setFile(null);
      setInputKey((k) => k + 1);
      setDone(`Uploaded "${stored.name}".`);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const download = async (stored: StoredFile) => {
    setError(null);
    try {
      const { url } = await apiJson<{ url: string }>(`/api/v1/files/${stored.id}/url`);
      window.location.assign(url);
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const remove = async (stored: StoredFile) => {
    if (removing) return;
    setError(null);
    setDone(null);
    setRemoving(stored.id);
    try {
      await apiJson(`/api/v1/files/${stored.id}`, { method: 'DELETE' });
      setFiles((current) => (current ?? []).filter((f) => f.id !== stored.id));
      setDone(`Deleted "${stored.name}".`);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setRemoving(null);
    }
  };

  return (
    <section aria-labelledby="resume-files-heading" style={{ marginTop: spacing.xl }}>
      <h2 id="resume-files-heading" style={{ fontSize: '1.125rem', marginBottom: spacing.md }}>
        Résumé files
      </h2>
      <Card style={{ marginBottom: spacing.lg }}>
        <CardContent style={{ padding: spacing.lg }}>
          {error && (
            <Notice
              tone="error"
              style={{ marginBottom: spacing.md }}
              data-testid="resume-file-error"
            >
              {error}
            </Notice>
          )}
          {done && (
            <Notice
              tone="success"
              style={{ marginBottom: spacing.md }}
              data-testid="resume-file-done"
            >
              {done}
            </Notice>
          )}
          <form onSubmit={upload} noValidate>
            <Input
              key={inputKey}
              id="resume-file"
              label="Upload a résumé you already have"
              type="file"
              accept={ACCEPT}
              helperText="PDF or Word (.docx), up to 5 MB. Only you can download it."
              onChange={(e) => {
                setFile(e.target.files?.[0] ?? null);
                setDone(null);
              }}
              data-testid="resume-file-input"
            />
            <Button type="submit" loading={busy} data-testid="resume-file-upload">
              Upload file
            </Button>
          </form>
        </CardContent>
      </Card>
      {loadError && <LoadError message={loadError} />}
      {!loadError && files === null && <p role="status">Loading your files.</p>}
      {files?.length === 0 && (
        <p style={{ color: colors.neutral[700] }} data-testid="resume-files-empty">
          No files uploaded yet.
        </p>
      )}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} data-testid="resume-files">
        {files?.map((stored) => (
          <li key={stored.id} style={{ marginBottom: spacing.md }}>
            <Card>
              <CardContent
                style={{
                  padding: spacing.lg,
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: spacing.md,
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontWeight: 600, overflowWrap: 'anywhere' }}>{stored.name}</p>
                  <p style={{ color: colors.neutral[700], fontSize: '0.875rem' }}>
                    {size(stored.sizeBytes)}
                    {stored.scanStatus === 'clean'
                      ? ' · checked for malware'
                      : ' · not checked for malware on this server'}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: spacing.sm }}>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => download(stored)}
                    aria-label={`Download ${stored.name}`}
                  >
                    Download
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => remove(stored)}
                    loading={removing === stored.id}
                    disabled={removing !== null}
                    aria-label={`Delete ${stored.name}`}
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
};
