import { ArrowLeft, CircleAlert, MoreHorizontal } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Avatar from '../components/Avatar.jsx';
import EmptyState from '../components/EmptyState.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import MessageBubble from '../components/MessageBubble.jsx';
import MessageInput from '../components/MessageInput.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useAutoScroll } from '../hooks/useAutoScroll.js';
import { useSocket } from '../hooks/useSocket.js';
import { getApiError } from '../services/api.js';
import { getMessagesRequest, sendMessageRequest } from '../services/messageService.js';
import { getUserRequest } from '../services/userService.js';
import { formatLastSeen, getId } from '../utils/date.js';

const Chat = () => {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const { socket } = useSocket();
  const [chatUser, setChatUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useAutoScroll(`${userId}:${messages.length}:${isTyping}`);

  const appendMessage = useCallback((message) => {
    setMessages((currentMessages) => currentMessages.some((item) => item._id === message._id) ? currentMessages : [...currentMessages, message]);
  }, []);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError('');
    setMessages([]);
    Promise.all([getUserRequest(userId), getMessagesRequest(userId)])
      .then(([userResponse, messagesResponse]) => {
        if (!active) return;
        setChatUser(userResponse.data.user);
        setMessages(messagesResponse.data.messages);
      })
      .catch((requestError) => active && setError(getApiError(requestError)))
      .finally(() => active && setIsLoading(false));

    return () => { active = false; };
  }, [userId]);

  useEffect(() => {
    if (!socket) return undefined;
    const onMessage = (message) => {
      const senderId = getId(message.sender);
      const recipientId = getId(message.recipient);
      if (senderId === userId || recipientId === userId) appendMessage(message);
    };
    const onTypingStart = ({ userId: typingUserId }) => typingUserId === userId && setIsTyping(true);
    const onTypingStop = ({ userId: typingUserId }) => typingUserId === userId && setIsTyping(false);
    const onStatus = ({ userId: statusUserId, isOnline, lastSeen }) => {
      if (statusUserId === userId) setChatUser((current) => current && { ...current, isOnline, lastSeen: lastSeen || current.lastSeen });
    };
    socket.on('message:new', onMessage);
    socket.on('typing:start', onTypingStart);
    socket.on('typing:stop', onTypingStop);
    socket.on('user:status', onStatus);
    return () => {
      socket.off('message:new', onMessage);
      socket.off('typing:start', onTypingStart);
      socket.off('typing:stop', onTypingStop);
      socket.off('user:status', onStatus);
    };
  }, [socket, userId, appendMessage]);

  const sendMessage = async (content) => {
    try {
      const { data } = await sendMessageRequest(userId, content);
      appendMessage(data.message);
    } catch (requestError) {
      setError(getApiError(requestError));
      throw requestError;
    }
  };

  if (isLoading) return <LoadingSpinner label="Opening conversation..." />;
  if (error && !chatUser) return <section className="flex h-full items-center justify-center"><EmptyState icon={CircleAlert} title="Unable to open this conversation" description={error} action={<Link to="/search" className="rounded-xl bg-ginger-500 px-4 py-2 text-sm font-semibold text-ink">Find people</Link>} /></section>;

  return (
    <section className="flex h-full min-h-0 flex-col bg-ink">
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-panel/50 px-4 sm:px-6">
        <Link to="/" className="icon-button -ml-2 lg:hidden" aria-label="Back to home"><ArrowLeft size={20} /></Link>
        <div className="relative"><Avatar user={chatUser} size="md" /><span className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-panel ${chatUser?.isOnline ? 'bg-emerald-400' : 'bg-stone-600'}`} /></div>
        <div className="min-w-0 flex-1"><h1 className="truncate font-semibold text-stone-100">{chatUser?.name}</h1><p className={`mt-0.5 truncate text-xs ${chatUser?.isOnline ? 'text-emerald-400' : 'text-stone-500'}`}>{isTyping ? 'Typing…' : chatUser?.isOnline ? 'Online' : formatLastSeen(chatUser?.lastSeen)}</p></div>
        <button className="icon-button" aria-label="Conversation options"><MoreHorizontal size={20} /></button>
      </header>
      {error && <p className="mx-4 mt-3 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>}
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6">
        {!messages.length && !error && <div className="flex h-full items-center justify-center"><EmptyState icon={ArrowLeft} title="No messages yet" description={`Send ${chatUser?.name || 'this person'} a message to start the conversation.`} /></div>}
        <div className="mx-auto max-w-4xl">{messages.map((message) => <MessageBubble key={message._id} message={message} currentUserId={currentUser?._id} />)}{isTyping && <div className="flex py-2"><div className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-elevated px-4 py-3"><span className="typing-dot h-1.5 w-1.5 rounded-full bg-stone-400" /><span className="typing-dot h-1.5 w-1.5 rounded-full bg-stone-400" /><span className="typing-dot h-1.5 w-1.5 rounded-full bg-stone-400" /></div></div>}<div ref={bottomRef} /></div>
      </div>
      <MessageInput onSend={sendMessage} socket={socket} recipientId={userId} disabled={!chatUser} />
    </section>
  );
};

export default Chat;
