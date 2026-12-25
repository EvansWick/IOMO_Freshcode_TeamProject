import {Route, BrowserRouter as Router, Routes} from 'react-router-dom';
import Layout from './pages/Layout';
import FilterPage from './pages/FilterPage';
import './App.css';
import UserPage from './pages/UserPage';


function App () {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route path='/filter' element={<FilterPage />}></Route>
            <Route path='/user' element={<UserPage />}></Route>
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
