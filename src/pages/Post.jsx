import React, { use } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import blogService from '../appwrite/config'
import { useEffect, useState } from 'react'
import { Container, Button } from '../components'
import { useSelector } from 'react-redux'
import parse from 'html-react-parser'


function Post() {
    const [post, setPost] = useState(null)
    const { slug } = useParams();
    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);
    const isAuthor = post && userData ? ((post.userid || post.userId) === userData.$id) : false;

    useEffect(() => {
        if (slug) {
            blogService.getBlogPostById(slug)
                .then(
                    (post) => {
                        if (post) setPost(post)
                        else navigate('/')
                    }
                )
        }
        else
            navigate('/');

    }, [slug, navigate])

    const deletePost = () => {
        if (post) {
            blogService.deleteBlogPost(post.$id)
                .then((res) => {
                    if (res)
                        blogService.deleteFeatureImage(post.featuredImage || post.featureImage);
                    navigate('/')
                })
        }
    }
    return post ? (
        <div className='py-8 bg-white'>
            <Container>
                <div className='w-full flex justify-center mb-6 relative rounded-xl'>
                    {(post.featuredImage || post.featureImage) ? (
                        <img
                            alt={post.title}
                            src={blogService.getFilePreview(post.featuredImage || post.featureImage)}
                            className='w-full max-h-[28rem] object-cover rounded-xl shadow'
                        />
                    ) : null}
                    {
                        isAuthor && (
                            <div className='absolute right-6 top-6'>
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button bgColor="bg-green-500" className="mr-3" >
                                        Edit
                                    </Button>
                                </Link>
                                <Button bgColor='bg-red-500' onClick={deletePost}>
                                    Delete
                                </Button>
                            </div>
                        )
                    }
                </div>
                <div className='w-full mb-6'>
                    <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
                </div>
                <div className='browser-css'>
                    {parse(post.content)}
                </div>
            </Container>
        </div>
    ) : null
}

export default Post