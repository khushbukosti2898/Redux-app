import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    userList: [],
    currentUser: null
}

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        login: (state, action) => {
            state.currentUser = action.payload
        },
        logout: (state) => {
            state.currentUser = null
        },
        setUsers: (state, action) => {
            state.userList = action.payload
        },
        addUser: (state, action) => {
            console.log(action.payload)
            state.userList.push(action.payload)
        },
        deleteUser: (state, action) => {
            state.userList = state.userList.filter((u) => u.id !== action.payload)
        },
        updateUser: (state, action) => {
            console.log(action.payload)
            const { id } = action.payload;
            const userIndex = state.userList.findIndex((u) => u.id === id)
            if (userIndex !== -1) {
                state.userList[userIndex] = { ...state.userList[userIndex], ...action.payload }
            }
        }
    }
})
export const { login, logout, setUsers, addUser, deleteUser, updateUser } = userSlice.actions;
export default userSlice.reducer

export const currentUserSelector = ((state) => {
    return state.user.currentUser;
})

export const currentUserListSelector = ((state) => state.user.userList)