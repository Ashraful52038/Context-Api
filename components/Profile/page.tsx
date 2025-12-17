'use client';

import UserContexts from '@/contexts/UserContexts';
import { useContext } from 'react';

function page() {
  const {user} = useContext(UserContexts);

  if (!user) return <div>Please Login</div>
  return (
    <div>Welcome{user.name}</div>
  )
}

export default page;