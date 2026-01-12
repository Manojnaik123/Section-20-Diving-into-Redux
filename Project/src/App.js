import { useSelector } from 'react-redux'; // new 
import { Fragment } from 'react/jsx-runtime'; 
import Counter from './components/Counter';
import Header from './components/Header'; 
import Auth from './components/Auth'; 
import UserProfile from './components/UserProfile';  // new 


function App() {
  const isAuth = useSelector(state => state.auth.isAuth);

  return (
    <Fragment> 
      <Header /> 
      {!isAuth &&  <Auth /> }
      {isAuth &&  <UserProfile /> }
      <Counter />
    </Fragment>

  );
}

export default App;
