import classes from './Counter.module.css';

import { counterActions } from '../store/counter'  // new 

import { useSelector, useDispatch } from 'react-redux';

const Counter = () => {
  const dispatch = useDispatch();

  const counter = useSelector(state => state.counter);
  const showCounter = useSelector(state => state.showCounter);

  function toggleCounterHandler() {
    dispatch(counterActions.toggleCounter())  // toggleCounter is a method which when excuted which when creates a full action object with respected type
  }

  const incHandler = () => {
    dispatch(counterActions.increment())
  };

  const decHandler = () => {
    dispatch(counterActions.decrement())    //new
  };

  // How to work with actions with payload. 
  function increseHandler() {
    dispatch(counterActions.increse(10));  // new 
  }

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {showCounter && <div className={classes.value}>{counter}</div>}
      <div>
        <button onClick={increseHandler}>Inc</button>
        <button onClick={decHandler}>Dec</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;
