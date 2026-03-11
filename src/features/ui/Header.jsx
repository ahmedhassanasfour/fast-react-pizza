import { Link } from 'react-router-dom';
import SearchOrder from '../order/SearchOrder';
import Username from '../users/UserName';

function Header() {
  return (
    <header className="border- flex items-center justify-between border-stone-200 bg-yellow-400 px-4 py-3 uppercase">
      <Link to="/" className="-tracking-widest">
        Fast React Pizza Co.
      </Link>
      <SearchOrder />
      <Username />
    </header>
  );
}

export default Header;
