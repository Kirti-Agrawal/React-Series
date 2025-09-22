import React from 'react'
import RTE from '../RTE';
import { Button, Input, Select } from '../index'
import { useForm } from 'react-hook-form';
import { useState, useCallback, useEffect } from 'react';
import blogService from '../../appwrite/config'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

// Add or Edit Post Form
// import RTE and slug funtionality

function PostForm({ post }) {
    const { register, handleSubmit, watch, control, getValues , setValue, reset } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.slug || post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        }
    })
    const  userData  = useSelector((state) => state.auth.userData);
    const navigate = useNavigate();

    const submit = async (data) => {
        if (post) {
            // update
            const file = data.image[0] ? await blogService.uploadFeatureImage(data.image[0]) : null;

            if (file) {
                blogService.deleteFeatureImage(post.featuredImage || post.featureImage);
            }
            const dbPost = await blogService.updateBlogPost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : undefined,
            })
            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);
            }
        }
        else {
            // create
            const file = await blogService.uploadFeatureImage(data.image[0]);

            if (file) {
                data.featuredImage = file.$id;
            }
            const dbPost = await blogService.createBlogPost({
                ...data,
                userid: userData.$id,
            })
            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);
            }
        }
    }
        const slugTransform = useCallback((value) => {
            
            if (value && typeof value === 'string') {
                return value.trim().toLowerCase().replace(/[^a-zA-Z\d\s]+/g, "-").replace(/\s/g, "-");
            }
            return "";

        }, [])

        useEffect(() => {
            //use of subscription   ///Again understand

            const subscription = watch((value, { name }) => {
                if (name === "title") {
                    setValue("slug", slugTransform(value.title), { shouldValidate: true })
                }
            })
            return () => subscription.unsubscribe()
        }, [watch, slugTransform, setValue])

        useEffect(() => {
            // When editing and post arrives asynchronously, populate the form
            if (post) {
                reset({
                    title: post.title || "",
                    slug: post.slug || post.$id || "",
                    content: post.content || "",
                    status: post.status || "active",
                })
            }
        }, [post, reset])


        return (
            //Design Form UI

            <form onSubmit={handleSubmit(submit)} className='flex flex-wrap'>
                <div className='w-full lg:w-2/3 px-2'>
                    <Input
                        label="Title"
                        placeholder='Post Title'
                        className='mb-4'
                        {...register("title", { required: true, minLength: 5 })}
                    />
                    <Input
                        label="Slug"
                        placeholder='Post Slug'
                        className='mb-4'
                        {...register("slug", { required: true })}
                        onInput={(e) => {
                            setValue("slug", slugTransform(e.target.value), { shouldValidate: true });
                        }}
                    />
                    <RTE name="content" control={control} label="Content" defaultValue={getValues("content")} />

                </div>
                <div className='w-full lg:w-1/3 px-2 mt-6 lg:mt-0'>
                    <Input
                        className='mb-4'
                        type="file"
                        label="Feature Image"
                        accept='image/png, image/jpeg, image/jpg, image/webp, image/gif'
                        {...register("image", { required: !post })}   //Not Understood
                    />
                    {post && (post.featuredImage || post.featureImage) && (
                        <div className='w-full mb-4'>
                            <img
                                src={blogService.getFilePreview(post.featuredImage || post.featureImage)}
                                alt={post.title}
                                className='w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg'
                            />

                        </div>
                    )}

                    <Select
                        label="Status"
                        options={["active", "inactive"]}
                        className='mb-4'
                        {...register("status", { required: true })}
                    />

                    <Button type="submit"
                        bgColor={post ? "bg-green-500" : undefined}
                        className='w-full'>
                        {post ? "Update" : "Create"}
                    </Button>

                </div>
            </form>
        )
    }


export default PostForm