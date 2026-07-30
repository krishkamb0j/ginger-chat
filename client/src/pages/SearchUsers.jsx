import { Search, UserRoundSearch } from 'lucide-react';
import { useEffect, useState } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import UserCard from '../components/UserCard.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { getApiError } from '../services/api.js';
import { getUsersRequest } from '../services/userService.js';

const SearchUsers = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError('');
    getUsersRequest(debouncedQuery)
      .then(({ data }) => active && setUsers(data.users))
      .catch((requestError) => active && setError(getApiError(requestError)))
      .finally(() => active && setIsLoading(false));
    return () => { active = false; };
  }, [debouncedQuery]);

  return (
    <section className="h-full overflow-y-auto p-5 sm:p-8"><div className="mx-auto max-w-4xl"><div className="mb-7"><p className="text-sm font-medium text-ginger-300">Discover</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Find people</h1><p className="mt-2 text-sm text-stone-400">Search every person registered on Ginger Chat and start a conversation.</p></div><div className="relative"><Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} className="input-field pl-11" placeholder="Search by name or email..." autoFocus /></div>
      <div className="mt-7 grid gap-3 md:grid-cols-2">{isLoading && <div className="md:col-span-2"><LoadingSpinner label="Searching people..." /></div>}{error && <div className="md:col-span-2"><EmptyState icon={UserRoundSearch} title="Search unavailable" description={error} /></div>}{!isLoading && !error && users.map((user) => <UserCard key={user._id} user={user} />)}{!isLoading && !error && !users.length && <div className="py-16 md:col-span-2"><EmptyState icon={UserRoundSearch} title="No people found" description={query ? 'Try a different name or email address.' : 'No other accounts have been created yet.'} /></div>}</div>
    </div></section>
  );
};

export default SearchUsers;
