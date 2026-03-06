import React, { Component } from 'react'

export class NewsItem extends Component {

  render() {

    let { title, description, imgUrl, newsUrl, author, date, source } = this.props;

    return (
      <div className='my-3'>

        <div className="card h-100">
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style={{ left: '90%', zIndex: '1' }}
          >
            {source}
            <span className="visually-hidden">unread messages</span>
          </span>

          <img
            src={imgUrl ? imgUrl : "https://images.unsplash.com/photo-1504711434969-e33886168f5c"}
            className="card-img-top"
            alt="news"
          />

          <div className="card-body">

            <h5 className="card-title">
              {title ? title : "Breaking News"}

            </h5>

            <p className="card-text">
              {description ? description : "Latest news update is available. Click below to read full article."}
            </p>
            <p className='card-text'><small className='text-muted'>By {!author ? "UnKnown" : author} on {new Date(date).toGMTString()}</small></p>
            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-dark"
            >
              Read More
            </a>

          </div>

        </div>

      </div>
    )
  }
}

export default NewsItem