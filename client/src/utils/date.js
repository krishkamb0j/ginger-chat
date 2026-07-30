export const formatMessageTime = (timestamp) =>
  new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date(timestamp));

export const formatLastSeen = (lastSeen) => {
  if (!lastSeen) return 'Offline';
  const date = new Date(lastSeen);
  const isToday = date.toDateString() === new Date().toDateString();

  return isToday
    ? `Last seen today at ${formatMessageTime(date)}`
    : `Last seen ${new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(date)}`;
};

export const getId = (value) => (typeof value === 'object' ? value?._id : value);
