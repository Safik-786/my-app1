
function DynamicId({ params }) {
  console.log(params)
  return (
    <div>
        <h2>Dynamic Url Page  { JSON.stringify(params)  }</h2>
        <h2>id= { params.id  }</h2>
      
    </div>
  )
}

export default DynamicId
