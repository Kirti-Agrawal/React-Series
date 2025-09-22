import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'


export const fetchPosts = createAsyncThunk("fetchPosts", async ()=>{
   const res = await fetch()
})

const postSlice = createSlice({
name: "posts",
initialState : {
   posts: [],
   selectedPost : null,
   loading: false,
   error :null
},
reducers : {
 selectPost : (state,action)=>{
    state.selectedPost = action.payload
 }
},
extraReducers : (builder)=>{
builder
// Fetch
.addCase()
}
})



export default postSlice.reducer;