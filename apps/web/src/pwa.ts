import { useEffect, useState } from 'react';

export type PwaCapability = {
  manifest: boolean;
  installed: boolean;
  offlineReady: boolean;
};

function detect(): PwaCapability {
  if (typeof window === 'undefined') {
    return { manifest: false, installed: false, offlineReady: false };
  }

  const manifest = document.querySelector('link[rel="manifest"]') !== null;

  const installed =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;

  const offlineReady = 'serviceWorker' in navigator && navigator.serviceWorker.controller !== null;

  return { manifest, installed, offlineReady };
}

export function usePwaCapability(): PwaCapability {
  // Detected before the first paint: starting from "nothing" and correcting
  // a moment later changed the header's width and shifted every page (CLS).
  const [capability, setCapability] = useState<PwaCapability>(detect);

  useEffect(() => {
    setCapability(detect());

    if (!('serviceWorker' in navigator)) {
      return;
    }

    let active = true;
    const update = () => {
      if (active) {
        setCapability((known) => {
          const now = detect();
          return { ...now, offlineReady: now.offlineReady || known.offlineReady };
        });
      }
    };

    navigator.serviceWorker.addEventListener('controllerchange', update);
    // An active worker opens the app offline next time, also when this page loaded
    // past it: by a hard reload, or while the worker was just starting.
    navigator.serviceWorker.ready
      .then(() => active && setCapability({ ...detect(), offlineReady: true }))
      .catch(update);

    return () => {
      active = false;
      navigator.serviceWorker.removeEventListener('controllerchange', update);
    };
  }, []);

  return capability;
}

export function describePwaCapability(capability: PwaCapability): {
  label: string;
  tone: 'active' | 'pending' | 'unavailable';
  detail: string;
} {
  if (capability.installed && capability.offlineReady) {
    return {
      label: 'Installed',
      tone: 'active',
      detail: 'Running as an installed app with offline support',
    };
  }
  if (capability.installed) {
    return { label: 'Installed', tone: 'active', detail: 'Running as an installed app' };
  }
  if (capability.manifest && capability.offlineReady) {
    return {
      label: 'Installable',
      tone: 'pending',
      detail: 'This app can be installed, and it opens offline',
    };
  }
  if (capability.manifest) {
    return {
      label: 'Installable',
      tone: 'pending',
      detail: 'This app can be installed, but offline support is not enabled',
    };
  }
  return {
    label: 'Not installable',
    tone: 'unavailable',
    detail: 'No web app manifest is declared',
  };
}
