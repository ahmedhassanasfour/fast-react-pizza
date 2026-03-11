import { useDispatch } from 'react-redux';
import Button from './../ui/Button';
import { deleteItem } from './cartSlice';
function DeleteItem({ id }) {
  const dispacth = useDispatch();
  return (
    <Button type="small" onClick={() => dispacth(deleteItem(id))}>
      Delete
    </Button>
  );
}

export default DeleteItem;
