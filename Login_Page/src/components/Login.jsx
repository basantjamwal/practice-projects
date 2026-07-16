import React, { useState, useContext } from 'react';
import UserContext from '../context/UserContext';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ username, password });
  };

  return (
    <div className='bg-slate-700 flex justify-center items-center flex-col py-4 rounded-3xl space-y-5 m-4'>
      <h2 className='text-center font-extrabold text-white'>Login</h2>
      <input
        type="text"
        value={username}
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
        className='rounded-md outline-blue-400 cursor-text'
      />
      <input
        type="password"
        value={password}
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        className='rounded-md outline-blue-400 cursor-text'
      />
      <button type="button" onClick={handleSubmit}
      className='bg-green-600 rounded-lg mx-20 w-1/3 cursor-pointer '>Submit</button>
    </div>
  );
}

export default Login;