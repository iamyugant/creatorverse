import { useRoutes, Link } from 'react-router-dom';
import ShowCreators from './pages/ShowCreators';
import ViewCreator from './pages/ViewCreator';
import AddCreator from './pages/AddCreator';
import EditCreator from './pages/EditCreator';

export default function App() {
  const routes = useRoutes([
    { path: '/', element: <ShowCreators /> },
    { path: '/creator/:id', element: <ViewCreator /> },
    { path: '/add', element: <AddCreator /> },
    { path: '/edit/:id', element: <EditCreator /> },
  ]);

  return (
    <div>
      <header className="hero-wrapper">
        <h1 className="hero-title">CREATORVERSE</h1>
        <div className="hero-btn-group">
          <Link to="/" className="btn-blue">VIEW ALL CREATORS</Link>
          <Link to="/add" className="btn-blue">ADD A CREATOR</Link>
        </div>
      </header>

      <main className="app-container">
        {routes}
      </main>
    </div>
  );
}