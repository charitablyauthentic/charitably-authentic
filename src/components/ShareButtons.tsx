import { useState } from 'react';
import { buildPinUrl } from '../lib/urls';

interface Props {
  pageUrl: string;
  imageUrl: string;
  description: string;
}

/** Small interactive island: save to Pinterest and copy the link. */
export default function ShareButtons({ pageUrl, imageUrl, description }: Props) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    setTimeout(() => setStatus('idle'), 2500);
  }

  return (
    <div className="share">
      <a
        className="button secondary"
        href={buildPinUrl({ pageUrl, imageUrl, description })}
        target="_blank"
        rel="noopener noreferrer"
      >
        Save to Pinterest
      </a>
      <button type="button" className="button secondary" onClick={copyLink}>
        {status === 'copied' ? 'Link copied' : status === 'failed' ? 'Copy failed' : 'Copy link'}
      </button>
      <span className="visually-hidden" aria-live="polite">
        {status === 'copied' ? 'Link copied to clipboard' : ''}
      </span>
    </div>
  );
}
