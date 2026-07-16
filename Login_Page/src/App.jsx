import UserContextProvider from './context/UserContextProvider';
import Login from './components/Login';
import Profile from './components/Profile';
import './App.css';

function App() {
  return (
    <div className="bg-violet-800 w-full min-h-screen flex justify-center items-center">
  <UserContextProvider>
    <div>
      <Login />
      <Profile />
    </div>
  </UserContextProvider>
</div>

  );
}

export default App;
