import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {

  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)

  // this replaces componentDidMount
  useEffect(() => {
    updateNews()
    // eslint-disable-next-line
  }, [])

  const updateNews = async () => {

    props.setProgress(10)

    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&page=1&pageSize=${props.pageSize}&apiKey=${props.apiKey}`

    props.setProgress(30)

    let data = await fetch(url)

    props.setProgress(60)

    let parsedData = await data.json()

    props.setProgress(90)

    setArticles(parsedData.articles || [])
    setTotalResults(parsedData.totalResults)
    setLoading(false)

    props.setProgress(100)
  }

  const fetchMoreData = async () => {

    props.setProgress(30)

    let nextPage = page + 1
    setPage(nextPage)

    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&page=${nextPage}&pageSize=${props.pageSize}&apiKey=${props.apiKey}`

    let data = await fetch(url)

    props.setProgress(60)

    let parsedData = await data.json()

    setArticles(articles.concat(parsedData.articles || []))
    setTotalResults(parsedData.totalResults)

    props.setProgress(100)
  }

  return (

    <div className="container my-3">

      <h2 className="text-center">
        NewsPinku - {props.category} Headlines
      </h2>

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length !== totalResults}
        loader={<h4 className="text-center">Loading more news...</h4>}
      >

        <div className="row">

          {articles.map((element) => {

            return (

              <div className="col-md-4" key={element.url}>

                <NewsItem
                  title={element.title}
                  description={element.description}
                  imgUrl={element.urlToImage ? element.urlToImage : "https://images.unsplash.com/photo-1504711434969-e33886168f5c"}
                  newsUrl={element.url}
                  source={element.source.name}
                />

              </div>

            )

          })}

        </div>

      </InfiniteScroll>

    </div>

  )
}

export default News