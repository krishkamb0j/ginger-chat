import { CheckCheck } from 'lucide-react';
import { formatMessageTime, getId } from '../utils/date.js';

const MessageBubble = ({ message, currentUserId }) => {
  const isMine = getId(message.sender) === currentUserId;
  return (
    <div className={`flex ${isMine ? 'justify-end' : 'justify-start'} py-1`}>
      <div className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-6 shadow-sm sm:max-w-[68%] ${isMine ? 'rounded-br-md bg-ginger-500 text-ink' : 'rounded-bl-md border border-line bg-elevated text-stone-100'}`}>
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
        <p className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${isMine ? 'text-ink/60' : 'text-stone-500'}`}>
          {formatMessageTime(message.createdAt)}
          {isMine && <CheckCheck size={13} strokeWidth={2.25} />}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
