import React from 'react'
import axios from 'axios'

const CreatePost = () => {

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target)

    axios.post("http://localhost:3000/create-post", formData)
      .then((res) => {
        alert("Post created successfully")
        e.target.reset();
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
        alert("Something went wrong!")
      })
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#262626] flex items-center justify-center p-4">
      <section className="w-full max-w-md bg-white border border-[#dbdbdb] rounded-2xl p-6 sm:p-8 shadow-sm">
        <h1 className="text-xl font-bold text-center bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] bg-clip-text text-transparent pb-4 mb-6 border-b border-[#efefef]">
          Create Post
        </h1> 

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="file"
            name="image"
            accept="image/*"
            required
            className="w-full text-sm text-[#737373] bg-[#fafafa] border border-[#dbdbdb] rounded-xl p-2.5 cursor-pointer file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gradient-to-r file:from-[#f09433] file:via-[#dc2743] file:to-[#bc1888] file:text-white hover:file:opacity-90 transition"
          />

          <input
            type="text"
            name="caption"
            placeholder="Write a caption..."
            required
            className="w-full rounded-xl bg-[#fafafa] border border-[#dbdbdb] px-3.5 py-2.5 text-sm text-[#262626] placeholder-[#8e8e8e] focus:outline-none focus:border-[#dc2743] focus:bg-white transition"
          />

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888] hover:opacity-95 active:scale-[0.99] text-white font-semibold text-sm shadow-sm transition cursor-pointer"
          >
            Submit
          </button>
        </form>
      </section>
    </div>
  )
}

export default CreatePost