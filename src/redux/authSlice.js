import { createSlice } from '@reduxjs/toolkit';

const DEFAULT_USERS = [
  {
    email: 'admin@luxe.com',
    username: 'admin',
    name: 'Victoria Admin',
    password: 'password123',
    role: 'Administrator',
    tier: 'Luxe VIP'
  },
  {
    email: 'guest@luxe.com',
    username: 'guest',
    name: 'Guest User',
    password: 'password123',
    role: 'Customer',
    tier: 'Luxe Member'
  }
];

const getStoredUsers = () => {
  const users = localStorage.getItem('sachika_luxe_users');
  if (users) {
    try {
      return JSON.parse(users);
    } catch (e) {
      return DEFAULT_USERS;
    }
  }
  localStorage.setItem('sachika_luxe_users', JSON.stringify(DEFAULT_USERS));
  return DEFAULT_USERS;
};

const getStoredSession = () => {
  const session = localStorage.getItem('sachika_luxe_session');
  if (session) {
    try {
      return JSON.parse(session);
    } catch (e) {
      return null;
    }
  }
  return null;
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    currentUser: getStoredSession(),
    users: getStoredUsers(),
    loading: false,
    error: null,
  },
  reducers: {
    setAuthLoading: (state, action) => {
      state.loading = action.payload;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    loginUserSuccess: (state, action) => {
      const user = action.payload;
      state.currentUser = user;
      state.error = null;
      state.loading = false;
      localStorage.setItem('sachika_luxe_session', JSON.stringify(user));
    },
    loginUserFailure: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    registerUserSuccess: (state, action) => {
      const { user, updatedUsers } = action.payload;
      state.users = updatedUsers;
      state.currentUser = user;
      state.error = null;
      state.loading = false;
      localStorage.setItem('sachika_luxe_users', JSON.stringify(updatedUsers));
      localStorage.setItem('sachika_luxe_session', JSON.stringify(user));
    },
    registerUserFailure: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    logout: (state) => {
      state.currentUser = null;
      state.error = null;
      state.loading = false;
      localStorage.removeItem('sachika_luxe_session');
    }
  }
});

// Thunk to simulate network delay for more realistic premium UI feel
export const loginUser = (credentials) => (dispatch, getState) => {
  dispatch(setAuthLoading(true));
  dispatch(clearAuthError());

  setTimeout(() => {
    const { users } = getState().auth;
    const foundUser = users.find(
      (u) => u.email.toLowerCase() === credentials.email.toLowerCase()
    );

    if (!foundUser) {
      dispatch(loginUserFailure('No account found with this email. Please sign up.'));
      return;
    }

    if (foundUser.password !== credentials.password) {
      dispatch(loginUserFailure('Incorrect password. Please try again.'));
      return;
    }

    // Exclude password from the logged-in session object for security simulation
    const { password, ...userProfile } = foundUser;
    dispatch(loginUserSuccess(userProfile));
  }, 1000);
};

export const registerUser = (userData) => (dispatch, getState) => {
  dispatch(setAuthLoading(true));
  dispatch(clearAuthError());

  setTimeout(() => {
    const { users } = getState().auth;
    const emailExists = users.some(
      (u) => u.email.toLowerCase() === userData.email.toLowerCase()
    );

    if (emailExists) {
      dispatch(registerUserFailure('An account with this email already exists.'));
      return;
    }

    const newUser = {
      email: userData.email.toLowerCase(),
      username: userData.username || userData.email.split('@')[0],
      name: userData.name,
      password: userData.password,
      role: 'Customer',
      tier: 'Luxe Member'
    };

    const updatedUsers = [...users, newUser];
    const { password, ...userProfile } = newUser;

    dispatch(registerUserSuccess({ user: userProfile, updatedUsers }));
  }, 1200);
};

export const {
  setAuthLoading,
  clearAuthError,
  loginUserSuccess,
  loginUserFailure,
  registerUserSuccess,
  registerUserFailure,
  logout
} = authSlice.actions;

export default authSlice.reducer;
