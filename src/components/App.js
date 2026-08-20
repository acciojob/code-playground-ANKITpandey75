import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Link,
  Redirect,
  Route,
  Switch,
} from 'react-router-dom';
import './../styles/App.css';

const PrivateRoute = ({ isAuthenticated, children, ...rest }) => (
  <Route
    {...rest}
    render={() =>
      isAuthenticated ? children : <Redirect to="/login" />
    }
  />
);

const Login = ({ login }) => (
  <div>
    <h2>Login Page</h2>
    <button type="button" onClick={login}>
      Login
    </button>
  </div>
);

const PlayGround = () => <h2>Welcome to Code Playground</h2>;

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <div className="main-container">
        <p>
          {isAuthenticated
            ? 'You are authenticated'
            : 'You are not authenticated, Please login first'}
        </p>

        <ul>
          <li>
            <Link to="/playground">PlayGround</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
        </ul>

        <Switch>
          <Route path="/login">
            <Login login={() => setIsAuthenticated(true)} />
          </Route>

          <PrivateRoute
            path="/playground"
            isAuthenticated={isAuthenticated}
          >
            <PlayGround />
          </PrivateRoute>

          <Route path="*">
            <p>Page not Found</p>
          </Route>
        </Switch>
      </div>
    </Router>
  );
};

export default App;