import React from 'react'

const NewsItem = (props)=>  {
  
  
    let {title , description ,imageUrl , newsUrl, author, publishedAt, source} = props;
    return (
      <div>
        <div className="card my-4" >
          <div style={{display:'flex' , justifyContent: 'flex-end' , position: 'absolute',right: '0'}}>
               <span className="badge rounded-pill bg-danger">{source}</span>
          </div>
          <img src={!imageUrl ? "https://cdn.motor1.com/images/mgl/Qe7jBN/s1/lexus-nx-us-spec.jpg" : imageUrl} className="card-img-top" alt="news" style={{height: "200px", objectFit: "cover"}}/>
          <div className="card-body">
            <h5 className="card-title">{title}</h5> 
            <span className="badge rounded-pill bg-dark"></span>
            <p className="card-text">{description}</p>
            <p className="card-text" ><small className="text-muted" >By <strong style={{ color : 'red'}}>{author || "Unknown"}</strong> at <u>{new Date(publishedAt).toGMTString() || "Unknown"}</u></small></p>
            <a href={newsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary">Read more</a>
          </div>
        </div>
      </div>
    )
  }


export default NewsItem