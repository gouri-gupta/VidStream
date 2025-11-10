import React from 'react'

const Displaydata = (props) => {

    let {video}=props
    console.log(video);
    let {title,author}=video
    
  return (
    <div>
        <h2>{title}</h2>
        <h2>Author : {author}</h2>
    </div>
  )
}

export default Displaydata