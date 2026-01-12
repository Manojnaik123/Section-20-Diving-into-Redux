# redux 
### it is a statemenagement system for cross-component or app-wide state 


## 1. Local State
### Definition: State belongs to a single component.

#### Example: E.g., listening to user input on an input field or toggling a "show more details" field.

#### Implementation: Should be managed inside the component via useState() / useReducer().

## 2. Cross-component State
### Definition: State affecting multiple components.

#### Example: E.g., open / closed state of a modal overlay.

#### Implementation: Requires "prop drilling".

## 3. App-wide State
### Definition: State affecting the entire app.

#### Example: E.g., user authentication status or chosen theme.

#### Implementation: Requires "prop drilling".

# 305 Redux vs react Context
## react context has some potential disadvantages 
### if we are building Complex application managing it with context is diffucult. 
### Context can work well with smaller ones. 

# 306 How redux works 
![alt text](image.png)
## we will have one central store that we can use in components. 
### The components will subscribe the central store and when ever the data changes the store notifies the components and then the component can get the data they need (This is called getting the slice of the redux store)
### Components do not directly manupulate the data in the redux store instead there is a concept called reducer. This reducer function is responsible for mutating the store data. 

### this reducer function is different from the useReducer which we learnt above. 

### How do then component change data?
#### We have actions- components dispath actions. actions are js objects that descreibes the kind of operation the reducer should perform. then this action is forwarded to reducer. then these reducer does what needed.
### when the data is changes in the reducer store, the subscribing components are notified. 

## IN Short 
### The components has the subscription of the central store. Components cannot directly manupulate store data. They will dispact a action. These actions will forward the instructions to these reducer. The reducer performs whats need to be done. After the state change, the store will spit out the slice to the effecting components. 

# 307 MUST READ: Redux createStore ()

#### In the next lectures, you'll learn about Redux and how to use it. As part of these lectures a so-called Redux store will be created with help of a function called createStore().

#### When using that function in your code, you might get a deprecation warning by your IDE or when running the app.

#### You should ignore this warning!

#### You can still use createStore() without issues.

#### Indeed, the React Redux team now recommends the usage of an extra package called Redux Toolkit and another way of creating the Redux store. That package will indeed be covered a little bit later in the course as well. But by first diving into createStore() and the next lectures, you'll learn how Redux works and what it does. This is some crucial knowledge that's required no matter if you're then using Redux Toolkit (as mentioned: Covered later as well) or not!

# 308 Exploring the Core redux Concepts 
### For now we just need an empty folder, but later we will work with projects. 

### In this folder create a js file and open terminal and run 'npm init -y'.
### After this we can simple install redux in terminal using "npm install redux"
### By this we will get all the dependent node modules 

```js
const redux = require('redux'); // this is hte default node js import syntax 

const counterReducer = (state = { counter: 0 }, action) => {
    // if (action.type === 'increment') {
        return {
            counter: state.counter + 1
        };
    // }

    // return state;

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

```

### If we now specify the type in the usereducer then we will see the out put as {counter : 1}
### This is because, when the store is initialize redux will execute the counterReducer Function. So, we get counter:2 without specifying the type. 

```jsx
const counterReducer = (state = { counter: 0 }, action) => {
    if (action.type === 'increment') {
        return {
            counter: state.counter + 1
        };
    }
    return state;
};
```

# 309 More redux basics 

### this below index.js file is created inside the folder store which is newly createed. 
### Here we are dispatching aa action with type 
```jsx
store.dispatch({type: 'increment'});
```
### While using th redux the goal is to do different thing for different actions. 

# 311 Creating redux store for react 

![alt text](image-1.png)

### Inside the index.js file we will code as below

```jsx
import {createStore} from 'redux';

const counterReducer = (state = {counter : 0}, action) => {
    if(action.type === 'increment'){
        counter: state.counter + 1
    }
    if(action.type === 'decrement'){
        counter: state.counter - 1
    }
    return state;
};

const store = createStore(counterReducer);

// previously in redux-demo.js we created a subscriber and dispatched the action in the same file but we are not gona do it here. 

// we will export the store and connect react project with it. 
export default store;
```

# 312 Providing the store 
### When we wrap a component with Provider only the components and its inside components are going to get access to its store. We are wrappinf the main App with provider. 

##### Index.js
```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import {Provider} from 'react-redux'; // new line 

import './index.css';
import App from './App';
import store from './store/index.jsx';  // new line 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Provider store={store}><App /></Provider>);  // changes wrapped the app with provider and added store prop
```

# 313 Using Redux Data in React Components. 

### Now, we are gonna connect the counter.jsx with the redux store. 
### For this changes applies as below in the counter.jsx

```jsx
import classes from './Counter.module.css';

import { useSelector } from 'react-redux';  // new line 
// There is also a useStore hook which gives us direct connect with the store. 
// But, useSelector is more convinient which allow us to directly select the part of the state managed by the store. 

const Counter = () => {
  const counter = useSelector(state => state.counter); // With this we will set up a subscription to the react store. 
  // So, the component will be updated and receive the latest snapshot automatically when ever the data changes. 


  const toggleCounterHandler = () => { };

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      <div className={classes.value}>{counter}</div> {/*  // We can use the counter here and see chanegs in the ui */}
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;
```
# 314 Dispatching Actions From Inside Components. 

### Now the project will run as expected and we will see the counter work as expected. 
```jsx
import classes from './Counter.module.css';

import { useSelector, useDispatch } from 'react-redux';  // chanegs 
// useDispatch - to dispatch actions. 

const Counter = () => {
  const dispatch = useDispatch();  // new line 

  const counter = useSelector(state => state.counter); 

  const toggleCounterHandler = () => { };

  const incHandler = () => {   // new func
    dispatch({type : 'increment'})
  };

  const decHandler = () => {    // new func
    dispatch({type : 'decrement'})
  };

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      <div className={classes.value}>{counter}</div> 
      <div>
        <button onClick={incHandler}>Inc</button> {/* changes */}
        <button onClick={decHandler}>Dec</button> {/* changes */}
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;

```

# 316 Attaching payload to Actions 

### Changes in index.js
### In store we add this new condition. 

```jsx
    if(action.type === 'increse'){  
        return {
            counter: state.counter + action.amount,
        }
    }
```
### Changes in counter.js
```jsx
import classes from './Counter.module.css';

import { useSelector, useDispatch } from 'react-redux';

const Counter = () => {
  const dispatch = useDispatch();

  const counter = useSelector(state => state.counter);

  const toggleCounterHandler = () => { };

  function increseHandler() {     /// new function 
    dispatch({
      type: 'increse',
      amount: 5
    })
  }

  const incHandler = () => {
    dispatch({ type: 'increment' })
  };

  const decHandler = () => {
    dispatch({ type: 'decrement' })
  };

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      <div className={classes.value}>{counter}</div>
      <div>
        <button onClick={increseHandler}>Inc</button>   {/*// changes */}
        <button onClick={decHandler}>Dec</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;

```

# 317 Working with multiple state properties 

### Upto now we have just worked with single counter value. 

### Now we will see how we can make the counter hidden and visible on click of the Toggle Counter. 

### For this we could use an local state and manupulate the UI. 
### This is the proper way of doing it. Because showing and hiding the counter is specific to the counter component. And, the same could be sait about the counter. We are only using the counter in this component.

### But for learning we are using this scenarious. 

### For now, lets assume the counter and toggler belongs to the global state. 

### For this to work we need to add new piece of data to the store. 

#### Counter.jsx
```jsx
import classes from './Counter.module.css';

import { useSelector, useDispatch } from 'react-redux';

const Counter = () => {
  const dispatch = useDispatch();

  const counter = useSelector(state => state.counter);
  const showCounter = useSelector(state => state.showCounter);   // new 

  function increseHandler() {     
    dispatch({
      type: 'increse',
      amount: 5
    })
  }

  function toggleCounterHandler(){        // new 
    dispatch({
      type : 'toggle'
    })
  }

  const incHandler = () => {
    dispatch({ type: 'increment' })
  };

  const decHandler = () => {
    dispatch({ type: 'decrement' })
  };

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {showCounter && <div className={classes.value}>{counter}</div>} {/*// changes */}
      <div>
        <button onClick={increseHandler}>Inc</button>   
        <button onClick={decHandler}>Dec</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;

```

```jsx
import { createStore } from 'redux';

const initialState = {   // new 
    counter: 0,
    showCounter: true
}

const counterReducer = (state = initialState, action) => {
    if (action.type === 'increment') {   // Now when we increment we are changing the counter. We dont care about the show counteer. 
        return {                       // We still need to set the show counter property, because we are returning the overall state object. 
            counter: state.counter + 1, // Redux wont merge changes with existing state, It instead replaces the existing state with return obj.
            showCounter: state.showCounter // We will further learn about it. 
        };
    }

    if (action.type === 'increse') {
        return {
            counter: state.counter + action.amount,
            showCounter: state.showCounter
        }
    }



    if (action.type === 'toggle') {
        return {
            counter: state.counter,
            showCounter: !state.showCounter
        }
    }

    return state;
};

const store = createStore(counterReducer);

export default store;
```
# 318 How to work with Redux State Correctly
### As we learn above that we will alwasy return a brand new snapshot of the state then the redux will use to replace existing state. 

### Now we might get a doubt that why cant we just access the counter and increment it and return the counter. 
#### Like this in the index,.js 

```jsx
    if (action.type === 'decrement') {   
        state.counter++;
        
       return state;
    }
```

### Although the app works completely fine. But, it must not be done this way. We should never mutate the existign state. Instead always override using brand new object. 

### If we mutate the state, this can lead to bugs or unpredictive behaviour. 

## IMP: Always return a brand new object. 

# 319 Redux Challenges & Introducing Redux Toolkit

### By now we have learnt the basics of redux. 
### The more complex our project become the more complexy it is to use redux.

### So, there is a slightly easy way to use redux as well. 
### We have learnt the core foundation above. now we will dive into this new topic. 

### Possible complexity we might face with complex project.
#### We might face issues with the action types. 
#### We might find it complex to return state with all properties. 

## But worry not. There is a solution that is Redux Toolkit. 

# 320 Adding State Slices. 

### Installing redux toolkit 
```bash
npm install @reduxjs/toolkit
```

### After installing redux toolkit we can simple remove the redux because toolkit includes it.
### Remove it from package.json's dependencies. If not keep it as it is

### now we will import createSlice from reduxtoolkit and work on it in the index.js of store. 


### As we see below this approach is more simpler than the previous approach. 
index.js
```jsx
import { createStore } from 'redux';
import {createSlice} from '@reduxjs/toolkit'; //new 
// there is also a createReducer function which will allow us to create a reducer but createSlice is more powerfull. 

const initialState = {   
    counter: 0,
    showCounter: true
}

createSlice({      // new 
    name:'counter',
    initialState: initialState,
    reducers: {
        increment(state) { // every method here will automatically receive latest state. Here we do not need action because
                            // these methods will automatically be called depending on which action was trigerred. 
                            // With this approach we do not need to write our own if checks.
                            // these function also receive action we do not need them here 
            state.counter++;  // here now we are allowed to mutate the state
        }, 
        decrement(state) {   
            state.counter--;
        },   
        increse(state, action) {  // here we need payload. we can accept the actions here which we ignored above because no payload. 
            state.counter = state.counter + action.amount;
        },       
        toggleCounter() {},
    }
});

const counterReducer = (state = initialState, action) => {
    if (action.type === 'increment') {   
        return {                        
            counter: state.counter + 1, 
            showCounter: state.showCounter 
        };
    }

    if (action.type === 'increse') {
        return {
            counter: state.counter + action.amount,
            showCounter: state.showCounter
        }
    }

    if (action.type === 'decrement') {   
        return {
            counter: state.counter - 1,
            showCounter: state.showCounter
        };
    }

    if (action.type === 'toggle') {
        return {
            counter: state.counter,
            showCounter: !state.showCounter
        }
    }

    return state;
};

const store = createStore(counterReducer);

export default store;
```

# 321 Connecting Redux Toolkit State. 

### Now to use our Slice. Firt of all we need to get the return value of createSlice. 
### and also get rid of the old counterreducer. 

```jsx
const counterSlice = createSlice({    

// passing it to the createstore function 
const store = createStore(counterSlice.reducer);

```

### These are all the final changes. 
```jsx
import { createStore } from 'redux';
import {createSlice, configureStore} from '@reduxjs/toolkit';
//  configureStore create store like createStore but it makes merging multiple reducer into one easier. 

const initialState = {   
    counter: 0,
    showCounter: true
}

const counterSlice = createSlice({      
    name:'counter',
    initialState: initialState,
    reducers: {
        increment(state) { 
            state.counter++;  
        }, 
        decrement(state) {   
            state.counter--;
        },   
        increse(state, action) {  
            state.counter = state.counter + action.amount;
        },       
        toggleCounter() {},
    }
});

// const store = configureStore(counterSlice.reducer); // this is god to go with single reducer. But with many reducer we might face trouble. 


const store = configureStore({   // new 
    reducer: counterSlice.reducer
})

export default store;
```

### Now we will learn how to dispatch actions. 

# 322 Migrating everything to Reduc ToolKit 
### createSlice create unique identifiers for our different reducers.
### To get hold of these identifiers we can use this below code \

![alt text](image-2.png)


### We can export these action like shown below 

```js
import { createStore } from 'redux';
import {createSlice, configureStore} from '@reduxjs/toolkit';

const initialState = {   
    counter: 0,
    showCounter: true
}

const counterSlice = createSlice({      
    name:'counter',
    initialState: initialState,
    reducers: {
        increment(state) { 
            state.counter++;  
        }, 
        decrement(state) {   
            state.counter--;
        },   
        increse(state, action) {  
            state.counter = state.counter + action.payload;  // payload is default by react cant change its naming. 
        },       
        toggleCounter(state) {
            state.showCounter = !state.showCounter;
        },
    }
});

const store = configureStore({   
    reducer: counterSlice.reducer
})

export const counterActions = counterSlice.actions; // new 

export default store;
```

## After that change accordingly in the counter.js
```jsx
import classes from './Counter.module.css';

import { counterActions } from '../store/index'  // new 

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

```

# 323 Working with multiple Slices 
### make changes in the App.js 

```jsx
import { Fragment } from 'react/jsx-runtime'; // new 
import Counter from './components/Counter';
import Header from './components/Header'; // new 
import Auth from './components/Auth'; // new 


function App() {
  return (
    <Fragment> {/* new */ }
      <Header /> {/* new */ }
      <Auth /> {/* new */ }
      <Counter />
    </Fragment>

  );
}

export default App;

```
### This is how the UI looks. 
![alt text](image-3.png)

### Now we are going to add state to this demo application 
### Well here we will make the login form work. 
### we will not add the authnication logic but we make this component work similarly to it. 
### we will make the navbar buttons visible only when logged in and also swap the login form to userprofile. 

### we wanna make sure when the user click the login button we set the user to authenticated. If we click the logout button we wanna set the user to not authenticated. 

#### We can technically do this. But, we want to keep counter and authencation seperate. 
```jsx 
import { createStore } from 'redux';
import {createSlice, configureStore} from '@reduxjs/toolkit';

const initialState = {   
    counter: 0,
    showCounter: true,
    isAuthenticated : false  // new 
}

const counterSlice = createSlice({      
    name:'counter',
    initialState: initialState,
    reducers: {
        login(){
            ///....  // new 
        },
        increment(state) { 
            state.counter++;  
        }, 
        decrement(state) {   
            state.counter--;
        },   
        increse(state, action) {  
            state.counter = state.counter + action.payload;  
        },       
        toggleCounter(state) {
            state.showCounter = !state.showCounter;
        },
    }
});

const store = configureStore({   
    reducer: counterSlice.reducer
})

export const counterActions = counterSlice.actions; // new 

export default store;
```

### redux store final changes 
```jsx
/import { createStore } from 'redux';
import { createSlice, configureStore } from '@reduxjs/toolkit';

const initialCounterState = {
    counter: 0,
    showCounter: true,
}

const counterSlice = createSlice({
    name: 'counter',
    initialState: initialCounterState,
    reducers: {
        increment(state) {
            state.counter++;
        },
        decrement(state) {
            state.counter--;
        },
        increse(state, action) {
            state.counter = state.counter + action.payload;
        },
        toggleCounter(state) {
            state.showCounter = !state.showCounter;
        },
    }
});

const initialAuthState = {  // new 
    isAuth: false
}

const authSlice = createSlice({  // new 
    name: 'auth',
    initialState: initialAuthState,
    reducers: {
        login(state) {
            state.isAuth = true;
        },
        logout(state) {
            state.isAuth = false;
        }
    }
})

// const store = configureStore({   
//     reducer: counterSlice.reducer
// })

const store = configureStore({
    reducer: { counter: counterSlice.reducer, auth: authSlice.reducer },
});

export const counterActions = counterSlice.actions; // new 
export const authActions = authSlice.actions; // new 

export default store;
```

# 324 Reading & Dispatching From a new slice

```jsx
import { useSelector } from 'react-redux'; // new 
import { Fragment } from 'react/jsx-runtime'; 
import Counter from './components/Counter';
import Header from './components/Header'; 
import Auth from './components/Auth'; 
import UserProfile from './components/UserProfile';  // new 


function App() {
  const isAuth = useSelector(state => state.auth.isAuth);

  return (
    <Fragment> 
      <Header /> 
      {!isAuth &&  <Auth /> }
      {isAuth &&  <UserProfile /> }
      <Counter />
    </Fragment>

  );
}

export default App;

```
#### header
```jsx
import classes from './Header.module.css';
import { useSelector, useDispatch } from 'react-redux';
import { authActions } from '../store/index';

const Header = () => {
  const dispatch = useDispatch();

  const isAuth = useSelector(state => state.auth.isAuth)

  const logoutHandler = () => {
    dispatch(authActions.logout());
  }
  return (
    <header className={classes.header}>
      <h1>Redux Auth</h1>
      {isAuth && <nav>
        <ul>
          <li>
            <a href='/'>My Products</a>
          </li>
          <li>
            <a href='/'>My Sales</a>
          </li>
          <li>
            <button onClick={logoutHandler}>Logout</button>
          </li>
        </ul>
      </nav>}
    </header>
  );
};

export default Header;
```

#### Auth 
```jsx 
import { useDispatch } from 'react-redux';

import classes from './Auth.module.css';
import { authActions } from '../store/index';

const Auth = () => {
  const dispatch = useDispatch();

  const loginHandler = (event) => {
    event.preventDefault();
    dispatch(authActions.login());
  };

  return (
    <main className={classes.auth}>
      <section>
        <form onSubmit={loginHandler}>
          <div className={classes.control}>
            <label htmlFor='email'>Email</label>
            <input type='email' id='email' />
          </div>
          <div className={classes.control}>
            <label htmlFor='password'>Password</label>
            <input type='password' id='password' />
          </div>
          <button>Login</button>
        </form>
      </section>
    </main>
  );
};

export default Auth;

```

# 325 Splitting Our Code 
### we will split the index js file in the store folder. 
### Afcourse it is a quite small file but in typicall projects handling everything in single file can  be confusing. 


### This is how change index.js in store 
```jsx 
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counter';
import authReducer from './auth';


const store = configureStore({
    reducer: { counter: counterReducer, auth: authReducer },
});

export default store;
```

### we will create a new Counter.js in store 
```jsx
import { createSlice, configureStore } from '@reduxjs/toolkit';

const initialCounterState = {
    counter: 0,
    showCounter: true,
}

const counterSlice = createSlice({
    name: 'counter',
    initialState: initialCounterState,
    reducers: {
        increment(state) {
            state.counter++;
        },
        decrement(state) {
            state.counter--;
        },
        increse(state, action) {
            state.counter = state.counter + action.payload;
        },
        toggleCounter(state) {
            state.showCounter = !state.showCounter;
        },
    }
});

export const counterActions = counterSlice.actions;
export default counterSlice.reducer;
```

### also create auth.js in store and this is its code 
```jsx 

import { createSlice, configureStore } from '@reduxjs/toolkit';


const initialAuthState = {  // new 
    isAuth: false
}

const authSlice = createSlice({  // new 
    name: 'auth',
    initialState: initialAuthState,
    reducers: {
        login(state) {
            state.isAuth = true;
        },
        logout(state) {
            state.isAuth = false;
        }
    }
})

export const authActions = authSlice.actions;
export default authSlice.reducer;

```