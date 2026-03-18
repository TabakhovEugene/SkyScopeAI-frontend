import { createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import authService from '../services/auth.service';

interface AuthState {
    user: string | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isError: boolean;
    message: string;
}

const user = localStorage.getItem('username');
const token = localStorage.getItem('access_token');

const initialState: AuthState = {
    user: user ? user : null,
    token: token ? token : null,
    isAuthenticated: !!token,
    isLoading: false,
    isError: false,
    message: '',
};

export const register = createAsyncThunk(
    'auth/register',
    async (user: any, thunkAPI) => {
        try {
            return await authService.register(user);
        } catch (error: any) {
            const message = error.response?.data?.error || error.message || error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const login = createAsyncThunk(
    'auth/login',
    async (user: any, thunkAPI) => {
        try {
            return await authService.login(user);
        } catch (error: any) {
            const message = error.response?.data?.error || error.message || error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const logout = createAsyncThunk('auth/logout', async () => {
    await authService.logout();
});

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isError = false;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(register.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(register.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                state.user = action.payload.username;
                state.token = action.payload.access;
            })
            .addCase(register.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload as string;
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(login.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                state.user = action.payload.username;
                state.token = action.payload.access;
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload as string;
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.isAuthenticated = false;
            });
    },
});

export const { reset } = authSlice.actions;
export default authSlice.reducer;