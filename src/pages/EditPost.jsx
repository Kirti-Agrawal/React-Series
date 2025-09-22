import React from 'react'
import { Container } from '../components'
import PostForm from '../components/post-form/PostForm'
import { useParams  ,useNavigate} from 'react-router-dom'
import { useEffect } from 'react'
import blogService from '../appwrite/config'
import { set } from 'react-hook-form'

function EditPost() {
const navigate = useNavigate();
const {slug} = useParams();
const [post , setPost] = React.useState(null);

useEffect(()=>{
    if(slug) {
blogService.getBlogPostById(slug)
.then((post)=>{
if(post){
    
    setPost(post)
}
})
    }
    else{
        navigate('/')
    }
    
 } ,[slug, navigate])
  return post ? (
    <div className='py-8'>
        <Container>
            <PostForm post={post} />
        </Container>
    </div>
  ): null
}

export default EditPost