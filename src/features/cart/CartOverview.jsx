import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { formatCurrency } from './../../utils/helpers';

function CartOverview() {
  const cart = useSelector((state) => state.cart.cart);
  const totalQuantity = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const totalPrice = cart.reduce((acc, curr) => acc + curr.totalPrice, 0);

  if (!totalQuantity) return null;
  return (
    <div className="sm: sp:px-6 flex items-center justify-between bg-stone-800 px-4 py-4 text-sm uppercase text-stone-200 md:text-base">
      <p className="space-x-4 font-semibold text-stone-300 sm:space-x-6">
        <span>{totalQuantity} pizzas</span>
        <span>${formatCurrency(totalPrice)}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
