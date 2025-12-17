'use client';

import UserContexts from '@/contexts/UserContexts';
import { useContext, useState } from 'react';

function page() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const {setUser} = useContext(UserContexts)

    const handleSubmit = (e: React.FormEvent)=>{
        e.preventDefault();
        setUser({username,password});
    }
return (
    <div>
        <h2>Login</h2>
        <input type='text'
        value={username}
        onChange={(e)=>setUsername(e.target.value)}
        placeholder='username'/>
        {" "}
        <input type='text'
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        placeholder='password'/>
        <button onClick={handleSubmit}>Submit</button>
    </div>
    )
}

export default page;