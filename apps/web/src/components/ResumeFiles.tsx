import React, { useCallback, useEffect, useState } from 'react';
import { useAction } from '../hooks/useAction.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { Button, ConfirmDialog, Input, LoadError, Loading, Notice, Section } from './ui/index.js';

/** A stored resume file as the files API shows it (ADR-020): never a storage path. */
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

// Mirrors FILE_PURPOSE_RULES.resume (packages/domain/src/files.ts): the server
// is the authority, this only saves an upload that would be refused.
const MAX_BYTES = 5 * 1024 * 1024;

const size = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1048576).toFixed(1)} MB`;

/**
 * Upload a resume you already have as a PDF or Word file (GAP-054, R-33).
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
  const [fileError, setFileError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<StoredFile | null>(null);
  const [removeError, setRemoveError] = useState<string | null>(null);
  const downloads = useAction();
  const removals = useAction();
  const removing = removals.isPending('remove');

  const load = useCallback(async () => {
    try {
      const { files: list } = await apiJson<{ files: StoredFile[] }>('/api/v1/files');
      if (document.activeElement?.closest('[data-testid="load-error-retry"]')) {
        document.getElementById('main-content')?.focus();
      }
      setFiles(list.filter((f) => f.purpose === 'resume'));
      setLoadError(null);
    } catch (err) {
      setLoadError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const refuse = (message: string) => {
    setFileError(message);
    document.getElementById('resume-file')?.focus();
  };

  const upload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setDone(null);
    setFileError(null);
    if (!file) return refuse('Choose a PDF or Word file first.');
    if (file.size > MAX_BYTES) {
      return refuse(`That file is ${size(file.size)}. The limit is 5 MB.`);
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

  const download = (stored: StoredFile) =>
    downloads.run(stored.id, async () => {
      setError(null);
      try {
        const { url } = await apiJson<{ url: string }>(`/api/v1/files/${stored.id}/url`);
        window.location.assign(url);
      } catch (err) {
        setError(errorMessage(err));
      }
    });

  const askRemove = (stored: StoredFile) => {
    setRemoveError(null);
    setConfirming(stored);
  };

  const remove = () =>
    removals.run('remove', async () => {
      if (!confirming) return;
      const stored = confirming;
      setError(null);
      setDone(null);
      setRemoveError(null);
      try {
        await apiJson(`/api/v1/files/${stored.id}`, { method: 'DELETE' });
        setFiles((current) => (current ?? []).filter((f) => f.id !== stored.id));
        setConfirming(null);
        setDone(`Deleted "${stored.name}".`);
      } catch (err) {
        setRemoveError(errorMessage(err));
      }
    });

  return (
    <Section title="Resume files" lead="Files you already have. Only you can download them." split>
      <form onSubmit={upload} noValidate className="formcol">
        {error && (
          <Notice tone="error" className="gap-below" data-testid="resume-file-error">
            {error}
          </Notice>
        )}
        {done && (
          <Notice tone="success" takeFocus className="gap-below" data-testid="resume-file-done">
            {done}
          </Notice>
        )}
        <Input
          key={inputKey}
          id="resume-file"
          label="Upload a resume you already have"
          type="file"
          accept={ACCEPT}
          hint="PDF or Word (.docx), up to 5 MB."
          error={fileError ?? undefined}
          onChange={(e) => {
            setFile(e.target.files?.[0] ?? null);
            setDone(null);
            setFileError(null);
          }}
          data-testid="resume-file-input"
        />
        <Button type="submit" loading={busy} data-testid="resume-file-upload">
          Upload file
        </Button>
        {/* Always present, so its text is announced when it appears. */}
        <p className="row__meta" role="status" data-testid="resume-file-progress">
          {busy && file ? `Uploading ${file.name} (${size(file.size)}). Keep this page open.` : ''}
        </p>
      </form>
      <div className="gap-above">
        {loadError && <LoadError message={loadError} onRetry={load} />}
        {!loadError && files === null && <Loading label="Loading your files…" rows={1} />}
        {files?.length === 0 && <p data-testid="resume-files-empty">No files uploaded yet.</p>}
        <ul className="rows rows--bare" data-testid="resume-files">
          {files?.map((stored) => (
            <li key={stored.id} className="row spread">
              <div>
                <p>
                  <strong>{stored.name}</strong>
                </p>
                <p className="row__meta">
                  {size(stored.sizeBytes)},{' '}
                  {stored.scanStatus === 'clean'
                    ? 'checked for malware'
                    : 'not checked for malware on this server'}
                </p>
              </div>
              <div className="cluster">
                <Button
                  size="sm"
                  onClick={() => void download(stored)}
                  loading={downloads.isPending(stored.id)}
                  aria-label={`Download ${stored.name}`}
                >
                  Download
                </Button>
                <Button
                  size="sm"
                  variant="quiet-danger"
                  onClick={() => askRemove(stored)}
                  aria-label={`Delete ${stored.name}`}
                >
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <ConfirmDialog
        isOpen={confirming !== null}
        title="Delete this file?"
        confirmLabel="Delete file"
        danger
        busy={removing}
        error={removeError}
        onConfirm={() => void remove()}
        onClose={() => setConfirming(null)}
      >
        <p>“{confirming?.name}” will be removed from your account. This cannot be undone.</p>
      </ConfirmDialog>
    </Section>
  );
};
