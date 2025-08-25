import React, {  useState } from 'react'
// import img from "./../../assets/post-2.jpg"
import UserInfo from '../UserInfo/UserInfo'
import { Link } from 'react-router'
import img from "./../../assets/83bc8b88cf6bc4b4e04d153a418cde62.jpg"
import CommentForm from '../CommentForm/CommentForm'
import AddPost from '../AddPost/AddPost'
import HeaderPosts from '../HeaderPosts/HeaderPosts'
// import { authContext } from '../Context/AuthContext'

function Posts({post, isPostsDateils}) {
  //  const  {photo} = useContext(authContext)
const [ContOne, setContOne] = useState(0)
const [LikesUpdet, setLikesUpdet] = useState(true)


function clikOnePlus(){
  setContOne(ContOne + 1)
  setLikesUpdet(false)
}



function clikTwoPlus(){
  setContOne(ContOne - 1)
  setLikesUpdet(true)

}
  


const date = new Date (post.createdAt).toLocaleDateString("en-us",{
day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true
})

// const dateComment = new Date (post.comments.commentCreator.createdAt).toLocaleDateString()
  
const [ShowComment, setShowComment] = useState(false)

function typeCommnt(){
setShowComment(true )
if (ShowComment === true) {
  setShowComment(false )
}else{
  setShowComment(true )
}
}

  return (
     
          <div className='md:w-2/3 lg:w-1/2 mx-auto'>



<div className='dark:border-1 border-gray-600 mb-5 rounded-xl border-solid bg-white  mt-8 dark:bg-base-200 p-5 shadow-xl'>

    <div className='header  '> 
 
    <HeaderPosts Name={post.user.name} date={date} ImgProfile={post.user.photo} PostId={post.user._id} DelPostId={post.id}/>

  </div>
{/* body */}
<div className="body mb-4">
  <p className='mb-6 text-center'>{post.body}</p>
  <img src={post.image} className='w-full rounded-lg' alt="" />
</div>

{/* comment  and like and share*/}
<div className='flex justify-between align-middle border-b-1 border-gray-500  border-solid mb-3 pb-2'>
  <span className='text-md text-gray-500 dark:text-white'> <i className="fa-solid fa-thumbs-up"></i> {ContOne} Likes</span>
  {isPostsDateils?  <span className='text-md text-gray-500 dark:text-white  ' > {post.comments.length}  Comments</span>:  <Link to={`/postsDateils/${post.id}`} className='text-md text-gray-500 dark:text-white  ' > {post.comments.length}  Comments</Link>}

</div>

<div className="comment flex justify-around   text-gray-500  dark:text-white">
  {LikesUpdet ? 
<button onClick={clikOnePlus} className='btn btn-ghost btn-md gap-2'><i className="fa-solid fa-thumbs-up"></i> Like</button>:
<button onClick={clikTwoPlus} className='btn btn-ghost text-blue-600 btn-md gap-2'><i className="fa-solid fa-thumbs-up"></i> Like</button>
}
{isPostsDateils? null : <button onClick={typeCommnt}  className='btn btn-ghost btn-md gap-2'><i className="fa-solid fa-comment"></i> Comment</button>}
<button className='btn btn-ghost btn-md gap-2'><i className="fa-solid fa-share"></i> Share</button>
</div>


{/* Comments */}

{isPostsDateils&& post.comments.map(function(comment , idx){return ( 
  <div key={idx} className='w-11/12 mx-auto bg-gray-200 dark:border-gray-600 mb-5  dark:border-1  rounded-xl border-solid  mt-8 dark:bg-base-200 p-5 shadow-xl '>
  <UserInfo Name={comment.commentCreator.name} date={comment.commentCreator.createdAt} idComment={comment.commentCreator._id} idCommentUser={comment._id} ImgProfile={comment?.commentCreator?.photo?.includes("undefined")?img : post.comments[0]?.commentCreator?.photo}/>
  <p className='ms-5'>{comment.content}</p>

</div>
)}) }
{isPostsDateils&&     <CommentForm  Com={isPostsDateils} id={post.id}/> }

{ShowComment&&  <CommentForm id={post.id}/>}

</div>
{/* Header */}
          </div>

    

  )
}

export default Posts