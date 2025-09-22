import React from 'react'
import { Link } from 'react-router-dom'
import blogService from '../appwrite/config'

function PostCard({$id , title , featuredImage}) {

  return (
<Link to ={`/post/${$id}`} className='block'>
<div className='w-full bg-white rounded-xl p-4 h-full shadow-sm border border-gray-100'>
<div className='w-full mb-4'>
{featuredImage ? (
  <img alt={title} src={blogService.getFilePreview(featuredImage)} className='w-full h-48 object-cover rounded-xl' loading='lazy' />
) : null}
</div>
<h2 className='text-lg font-semibold leading-snug'>{title}</h2>
</div>

</Link>
  )
}

export default PostCard