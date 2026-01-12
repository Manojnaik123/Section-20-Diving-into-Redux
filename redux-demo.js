const redux = require('redux'); // this is hte default node js import syntax 

const counterReducer = (state = { counter: 0 }, action) => { // Giving state initial value is necessary, If we not error occurs. 
    if (action.type === 'increment') {
        return {
            counter: state.counter + 1
        };
    }
    if(action.type === 'decrement'){
        return {
            counter : state.counter - 1
        }
    }
    return state;
};

const store = redux.createStore(counterReducer);

const counterSubscriber = () => {   // this func will be trigerred when ever the state is changed. 
    const latestState = store.getState();
    console.log(latestState);
}

store.subscribe(counterSubscriber); // this method wants subscriber function which redux will execute when the data in store is changed. 
// we do not execute the counterSubscriber func we just point to it 

// ? If we execute the above code nothing happens because we havent dispatched actions. 

// ! now lets create and dispatch an action 
store.dispatch({ type: 'increment' });

// ? If we execute noe without the type logic in the useReducer We will get { counter: 2 } as output. 

store.dispatch({ type: 'decrement' });
