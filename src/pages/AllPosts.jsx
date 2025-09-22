import React, { useEffect, useState } from 'react'
import blogService from '../appwrite/config'
import { useNavigate } from 'react-router-dom'
import { Container, PostCard } from '../components'

function AllPosts() {
  const [posts, setPosts] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    blogService.listBlogPosts([])
      .then((postList) => {
        if (postList) setPosts(postList)
      })
  }, [])
  return (
    <div className='w-full py-8'>
      <Container>
        <div className='flex flex-wrap -mx-2'>
          {
            posts.length > 0 ? posts.map((post) => {
              return (
                <div key={post.$id} className='w-full sm:w-1/2 lg:w-1/3 px-2 mb-4'>
                  <PostCard {...post} />
                </div>
              )
            }) : null
          }
        </div>
      </Container>
    </div>
  )
}

export default AllPosts