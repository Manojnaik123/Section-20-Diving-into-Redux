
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