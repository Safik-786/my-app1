


import connectDB from '@/lib/connectDB'
import Post from '@/models/posts'
import { revalidatePath } from 'next/cache'

const create = async (formData) => {
  "use server"
  await connectDB()
  await Post.create({
    title: formData.get('title'),
    body: formData.get('body')
  })
  
// Works only in Server Components and Server Actions Doesn't work in Client Components (you'd use router.refresh() there). revalidatePath is a function provided by Next.js (specifically from next/cache) that allows you to manually purge the cached data of a specific page or route and trigger a fresh render with updated data.
  revalidatePath('/') // Revalidate the page to show fresh data
}

async function GetDataServerAction() {
  await connectDB()
  const allPosts = await Post.find({})
  return (
    <div className='flex justify-around'>
      {/* Form with key prop to reset after submission */}
      <form key={Date.now()} className=' mb-5' action={create}>
        <h2 className='text-4xl my-8 text-center bg-pink-300  border-pink-900'>Send Data to Api</h2>
        <label htmlFor="title">Post Title:</label>
        <input 
          className='border px-2 border-gray-900 rounded mx-3' 
          name='title' 
          required
          placeholder='Enter Title'
          type="text" 
          defaultValue="" // Reset on form reload
        /><br /><br />
        <label htmlFor="body">Post Description:</label>
        <input 
          className='border px-2 border-gray-900 rounded mx-3' 
          name='body' 
          placeholder='Post Description'
          required 
          type="text" 
          defaultValue="" // Reset on form reload
        /><br /> <br />
        <button 
          className='border block mx-auto w-[100%] px-2 py-1 bg-green-500 hover:bg-green-700 text-white rounded' 
          type="submit"
        >
          Submit
        </button>
      </form>
      <div className='w-[300px]  h-50 '>
        <h2 className='text-2xl text-center text-white bg-blue-700 py-4 rounded-t-lg'>Show Details</h2>
        {[...allPosts].reverse().map((item, i) => (
          <ul key={i} className={`px-5 py-2 my-2 ${i % 2 == 0 ? "bg-red-400" : "bg-green-500"} `}>
            <li>title: {item.title}</li>
            <li>description: {item.body}</li>
          </ul>
        ))}
      </div>
    </div>
  )
}

export default GetDataServerAction