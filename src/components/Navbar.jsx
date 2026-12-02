import { Link, NavLink } from 'react-router-dom';
import { Film, Bookmark } from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';

export default function Navbar() {
  const { watchlist } = useWatchlist();
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <Film size={24} />
          <span>CineVault</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Discover
          </NavLink>
          <NavLink
            to="/watchlist"
            className={({ isActive }) => (isActive ? 'active watchlist-link' : 'watchlist-link')}
          >
            <Bookmark size={16} />
            <span>Watchlist</span>
            <span className="badge">{watchlist.length}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
