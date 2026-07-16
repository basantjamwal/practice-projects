import React, { useContext } from 'react';
import UserContext from '../context/UserContext';

function Profile() {
  const { user } = useContext(UserContext);

  if (!user) {
    return (
      <div className="bg-red-600 text-center font-extrabold mx-24 rounded-xl p-3 shadow-xl text-white font-mono">
        Login Required
      </div>
    );
  }

  return (
    <div className="bg-green-600 text-center font-extrabold mx-24 rounded-xl p-3 shadow-xl text-white font-mono">
      Welcome {user.username}
    </div>
  );
}

export default Profile;
