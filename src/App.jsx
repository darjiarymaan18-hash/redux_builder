import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "./features/counter/counterSlice";
import './App.css'; // આ લાઇન ખાસ ચેક કરજો કે છે કે નહીં

function App() {    
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    /* અહીં મેં inline style કાઢીને className આપ્યા છે */
    <div className="counter-container">
      <h1>Redux Toolkit Counter</h1>

      <div className="count-display">{count}</div>

      <div className="button-group">
        <button className="inc-btn" onClick={() => dispatch(increment())}>
          Increment +
        </button>

        <button className="dec-btn" onClick={() => dispatch(decrement())}>
          Decrement -  
        </button>
      </div>
    </div>
  );
}

export default App;