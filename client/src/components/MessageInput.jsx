import { SendHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const MessageInput = ({ onSend, disabled, socket, recipientId }) => {
  const [content, setContent] = useState('');
  const [isSending, setIsSending] = useState(false);
  const typingTimeout = useRef();
  const hasAnnouncedTyping = useRef(false);

  const stopTyping = () => {
    window.clearTimeout(typingTimeout.current);
    if (hasAnnouncedTyping.current) socket?.emit('typing:stop', { recipientId });
    hasAnnouncedTyping.current = false;
  };

  useEffect(() => () => stopTyping(), [socket, recipientId]);

  const handleChange = (event) => {
    setContent(event.target.value);
    if (event.target.value.trim() && !hasAnnouncedTyping.current) {
      socket?.emit('typing:start', { recipientId });
      hasAnnouncedTyping.current = true;
    }
    window.clearTimeout(typingTimeout.current);
    typingTimeout.current = window.setTimeout(stopTyping, 1_200);
  };

  const submit = async (event) => {
    event.preventDefault();
    const text = content.trim();
    if (!text || disabled || isSending) return;
    setIsSending(true);
    stopTyping();
    try {
      await onSend(text);
      setContent('');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="border-t border-line bg-panel/75 p-3 backdrop-blur sm:p-4">
      <div className="flex items-end gap-2 rounded-2xl border border-line bg-white/[0.035] p-1.5 focus-within:border-ginger-400/70 focus-within:ring-2 focus-within:ring-ginger-500/15">
        <textarea
          value={content}
          onChange={handleChange}
          onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) submit(event); }}
          placeholder="Write a message..."
          disabled={disabled || isSending}
          rows={1}
          maxLength={2000}
          className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-3 py-2 text-sm text-stone-100 outline-none placeholder:text-stone-500 disabled:cursor-not-allowed"
        />
        <button
          type="submit"
          disabled={!content.trim() || disabled || isSending}
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ginger-500 text-ink transition hover:bg-ginger-400 disabled:cursor-not-allowed disabled:opacity-40"
        ><SendHorizontal size={18} strokeWidth={2.5} /></button>
      </div>
      <p className="mt-2 hidden pl-2 text-[11px] text-stone-600 sm:block">Press Enter to send · Shift + Enter for a new line</p>
    </form>
  );
};

export default MessageInput;
