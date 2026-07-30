import { useState } from 'react';

const avatarColors = [
  'from-amber-500 to-orange-700',
  'from-rose-500 to-red-800',
  'from-violet-500 to-purple-800',
  'from-sky-500 to-blue-800',
  'from-emerald-500 to-teal-800',
];

const Avatar = ({ user, size = 'md', className = '' }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const initials = user?.name
    ?.split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || '?';
  const colorIndex = (user?.name?.charCodeAt(0) || 0) % avatarColors.length;
  const dimensions = { sm: 'h-9 w-9 text-xs', md: 'h-11 w-11 text-sm', lg: 'h-16 w-16 text-lg', xl: 'h-24 w-24 text-2xl' };

  if (user?.avatar && !imageFailed) {
    return (
      <img
        src={user.avatar}
        alt={`${user.name}'s avatar`}
        onError={() => setImageFailed(true)}
        className={`${dimensions[size]} shrink-0 rounded-2xl object-cover ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={`${user?.name || 'User'} avatar`}
      className={`${dimensions[size]} shrink-0 rounded-2xl bg-gradient-to-br ${avatarColors[colorIndex]} flex items-center justify-center font-semibold text-white shadow-inner ${className}`}
    >
      {initials}
    </div>
  );
};

export default Avatar;
