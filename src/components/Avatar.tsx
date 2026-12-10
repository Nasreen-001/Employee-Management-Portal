import { useState } from 'react';

interface AvatarProps {
  src?: string;
  name: string;
  className?: string;
}

export function Avatar({ src, name, className = 'w-8 h-8' }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  if (!src || failed) {
    return (
      <div
        aria-label={name}
        className={`${className} rounded-full bg-light-tertiary-container text-light-on-tertiary-container border border-light-outline-variant flex items-center justify-center font-label text-label-sm font-semibold shrink-0 select-none`}
      >
        {initials || 'NH'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} rounded-full object-cover border border-light-outline-variant shrink-0`}
    />
  );
}
