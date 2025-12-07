
function Posts({ params }) {
  console.log(params)
  return (
    <div>
      <h1> This is Catch All Item   </h1>
      <h1>params= {JSON.stringify(params)}</h1><br />

      <h5>params.posts[0]= {params.posts[0]} </h5><br />
      <h5>params.posts[1]= {params.posts[1]} </h5><br />
      <h5>params.posts[2]= {params.posts[2]} </h5><br />


      {/* output : { posts: [ 'safik', 'rahul' ] } */}



      {/*   learn optional concept */}

    </div>
  )
}

export default Posts
