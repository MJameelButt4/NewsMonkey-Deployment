
import { useState, useEffect } from "react";
import NewsItem from "./NewsItem";
import PropTypes from "prop-types";
import Spinner from "./spinner";
import InfiniteScroll from "react-infinite-scroll-component";

const News = ({ country, category, ApiKey, pageSize, setProgress }) => {

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const capitalized = (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  };

  // Fetch news when category or other required props change
  useEffect(() => {

    const updateNews = async () => {
      setProgress(10);
      setLoading(true);
      setPage(1);

      let url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${ApiKey}&pageSize=${pageSize}&page=1`;

      try {
        let data = await fetch(url);
        setProgress(30);

        let parsedData = await data.json();
        setProgress(70);

        setTotalResults(parsedData.totalResults || 0);
        setArticles(parsedData.articles || []);

        setProgress(100);

      } catch (error) {
        console.log(error);
        setArticles([]);
        setTotalResults(0);

      } finally {
        setLoading(false);
      }
    };

    document.title = `${capitalized(category)} - NewsMonkey`;
    updateNews();

  }, [category, country, ApiKey, pageSize, setProgress]);


  // Fetch more news when user scrolls down
  const fetchMoreData = async () => {

    let url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${ApiKey}&pageSize=${pageSize}&page=${page + 1}`;

    setPage(page + 1);
    setLoading(true);

    try {
      let data = await fetch(url);
      let parsedData = await data.json();

      setArticles(prevArticles =>
        prevArticles.concat(parsedData.articles || [])
      );

      setTotalResults(parsedData.totalResults || 0);

    } catch (error) {
      console.log(error);

    } finally {
      setLoading(false);
    }
  };


  return (
    <>
      <h1
        className="text-center"
        style={{ margin: "35px", marginTop: "90px" }}
      >
        News Monkey - Top {capitalized(category)} Headlines
      </h1>

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length < totalResults}
        loader={loading ? <Spinner /> : null}
      >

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
                    source={element.source?.name}
                  />

                </div>
              );
            })}

          </div>
        </div>

      </InfiniteScroll>
    </>
  );
};


News.defaultProps = {
  country: "us",
  pageSize: 15,
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  ApiKey: PropTypes.string,
  setProgress: PropTypes.func,
};

export default News;
