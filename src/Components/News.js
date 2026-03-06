import React, { Component } from 'react'
import NewsItem from './NewsItem'
import PropTypes from 'prop-types'

export class News extends Component {

  static defaultProps = {
    country: 'us',
    category: 'general'
}
  static propTypes = {
    country: PropTypes.string,
    category: PropTypes.string
  }

  constructor(props) {
    super(props)

    this.state = {
      articles: [],
      loading: true,
      page: 1
    }
  }

  async componentDidMount() {

    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&page=${this.state.page}&pageSize=9&apiKey=45636028bf7d4779bc3241d97006c329`

    let data = await fetch(url)
    let parsedData = await data.json()

    this.setState({
      articles: parsedData.articles,
      loading: false
    })

  }

  handlePreClick = async () => {

    if (this.state.page <= 1) return

    this.setState({ loading: true })

    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&page=${this.state.page - 1}&pageSize=9&apiKey=45636028bf7d4779bc3241d97006c329`

    let data = await fetch(url)
    let parsedData = await data.json()

    this.setState({
      page: this.state.page - 1,
      articles: parsedData.articles,
      loading: false
    })
  }

  handleNextClick = async () => {

    this.setState({ loading: true })

    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&page=${this.state.page + 1}&pageSize=9&apiKey=45636028bf7d4779bc3241d97006c329`

    let data = await fetch(url)
    let parsedData = await data.json()

    if (parsedData.articles.length === 0) {
      this.setState({ loading: false })
      return
    }

    this.setState({
      page: this.state.page + 1,
      articles: parsedData.articles,
      loading: false
    })
  }

  render() {

    return (
      <div className='container my-3'>

        <h2 className="text-center">
          NewsPinku - {this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)} Headlines
        </h2>

        {this.state.loading && 
          <h4 className="text-center my-4">Loading News...</h4>
        }

        {!this.state.loading && this.state.articles.length === 0 &&
          <h4 className="text-center my-5">No more news available</h4>
        }

        <div className="row">

          {this.state.articles.map((element) => {

            return (
              <div className="col-md-4" key={element.url}>

                <NewsItem
                  title={element.title ? element.title.slice(0, 45) : ""}
                  description={element.description ? element.description.slice(0, 88) : ""}
                  imgUrl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                />

              </div>
            )

          })}

        </div>

        <div className="container d-flex justify-content-between my-4">

          <button
            disabled={this.state.page <= 1}
            type="button"
            className="btn btn-dark"
            onClick={this.handlePreClick}
          >
            &laquo; Previous
          </button>

          <button
            type="button"
            className="btn btn-dark"
            onClick={this.handleNextClick}
          >
            Next &raquo;
          </button>

        </div>

      </div>
    )
  }
}

export default News