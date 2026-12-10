import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {
    const [posts, setPosts] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/your-posts')
        .then((res) => {
            setPosts(Array.isArray(res.data.post) ? res.data.post : [])
        })
        .catch((err) => {
            console.log(err)
        })
}, [])

    return (
        <section className='feed-Section min-h-screen bg-[#fafafa] text-[#262626] py-10 px-4 sm:px-8'>
            {
                posts.length > 0 ? (
                    <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                        <h1 className='col-span-full text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] bg-clip-text text-transparent mb-2'>
                            Your Feed
                        </h1>
                        {
                            posts.map((post) => (
                                <div key={post._id} className='post-card bg-white border border-[#dbdbdb] rounded-2xl overflow-hidden shadow-sm flex flex-col hover:border-[#bc1888]/40 transition'>
                                    <img
                                        src={post.image}
                                        alt={post.caption}
                                        className='w-full h-64 object-cover bg-[#efefef]'
                                    />
                                    <p className='p-4 text-sm text-[#262626] leading-relaxed line-clamp-3 border-t border-[#efefef]'>
                                        {post.caption}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                ) : (
                    <h1 className='text-center text-xl font-semibold text-[#8e8e8e] mt-20'>
                        No Posts Available
                    </h1>
                )
            }
        </section>
    )
}

export default Feed