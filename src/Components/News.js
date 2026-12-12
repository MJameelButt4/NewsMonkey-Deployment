import {useState ,useEffect} from "react";
import NewsItem from "./NewsItem";
import PropTypes from "prop-types";
import Spinner from "./spinner";
import InfiniteScroll from "react-infinite-scroll-component";
const News = (props) => {

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const capitalized = (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  };

  // constructor(props) {
  //   super(props);
   
  // }
  const updateNews = async () => {
    {
      props.setProgress(10);
      let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.ApiKey}&pageSize=${props.pageSize}&page=${page}`;
      setLoading(true);
      let data = await fetch(url);
      props.setProgress(30);
      let parsedData = await data.json();
      props.setProgress(70);
      console.log(parsedData);
      setTotalResults(parsedData.totalResults || 0);
      setArticles(parsedData.articles || []);
      setLoading(false);
      props.setProgress(100);
    }
  }
  useEffect(() => {
    document.title = `${capitalized(props.category)} - NewsMonkey`;
    updateNews();
    
  } , []);

  // const handlePreviousbtn = () => {
  //   setPage(page -1), 
  //   updateNews;
  // };

  // const handleNextbtn = () => {
  //   setPage(page + 1);
  //   updateNews();
  // };


  const fetchMoreData = async () => {
  let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.ApiKey}&pageSize=${props.pageSize}&page=${page + 1}`;
  setPage(page + 1);
  setLoading(true);

  let data = await fetch(url);
  let parsedData = await data.json();

  console.log(parsedData);

  setArticles(articles.concat(parsedData.articles || []));
  setTotalResults(parsedData.totalResults );
  setLoading(false);
};
  

  
    return (
      <>
        <h1 className="text-center" style={{ margin: "35px" ,marginTop:'90px' }}>
          News Monkey - Top {capitalized(props.category)} Headlines
        </h1>
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length < totalResults}
          loader={loading ? <Spinner /> : null}
           
        >
        
        {/* {this.state.loading && <Spinner />} */}
        <div className="container">
        <div className="row">
          {articles.map((element) => {
            return (
              <div className="col-md-4" key={element.url}>
                <NewsItem
                  title={element.title ? element.title : ""}
                  description={element.description ? element.description : ""}
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author}
                  publishedAt={element.publishedAt}
                  source={element.source.name}
                />
              </div>
            
            );
          })}
        </div>
        </div>
        </InfiniteScroll>  
        
        {/* <div className="container d-flex justify-content-between">
          <button
            type="button"
            disabled={this.state.page <= 1}
            className="btn btn-success"
            onClick={this.handlePreviousbtn}
          >
            &larr; Previous
          </button>
          <button
            type="button"
            disabled={
              this.state.page >=
              Math.ceil(this.state.totalResults / this.props.pageSize)
            }
            className="btn btn-success"
            onClick={this.handleNextbtn}
          >
            Next &rarr;
          </button>
        </div> */}
      </>
    );
  
}
  News.defaultProps = {
    country: "us",
    pageSize: 15,
  };
  News.propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };
export default News;
