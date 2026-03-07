import React from 'react'

const NewsItem = (props) => {



  let { title, description, imgUrl, newsUrl, source } = props

  return (

    <div className="my-3">

      <div className="card">
        <span className="badge rounded-pill bg-danger"
          style={{ position: "absolute", right: "0" }}>
          {source}
        </span>
        <img
          src={imgUrl || "https://via.placeholder.com/300"}
          className="card-img-top"
          alt="news"
        />

        <div className="card-body">

          <h5 className="card-title">{title}</h5>

          <p className="card-text">{description}</p>

          <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-dark">
            Read More
          </a>

        </div>

      </div>

    </div>

  )



}

export default NewsItem