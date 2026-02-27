import { memo, useEffect, useState } from "react";


const HomePage = () => {
  const [category, setCategory] = useState("general");
  const apiKey = "a09fea244dc94ce882b2bc246f3b5f43";
  const api = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(false)

  const getApiData = async () => {
    setLoading(false)
    try {
      const response = await fetch(api);
      const data = await response.json();
      setApiData(data.articles);
    } catch (error) {
      console.log('Fething error:' + error)
    } finally {
      setLoading(true)
    }
  };

  useEffect(() => {
    getApiData();
  }, [category]);


  return (
    <>
      {/*  here is start navbar section  */}

      <div className="navBar">
        <div className="logoBox">
          <h1> News Orbit</h1>
        </div>
        <div className="linksBox">
          <ul>
            <li onClick={() => setCategory("technology")}>Technology</li>
            <li onClick={() => setCategory("business")}>Business</li>
            <li onClick={() => setCategory("health")}>Helth</li>
            <li onClick={() => setCategory("sports")}>Sport</li>
            <li onClick={() => setCategory("entertainment")}>Entertainment</li>
          </ul>
        </div>
      </div>

      {/*  here is end navbar section  */}

      {/*  here is start hero section  */}

      <div className="hero-section">
        <h1>
          Latest <span>News</span>
        </h1>
      </div>

      { loading ?  <div className="mainSection">
        {apiData.map((data) => (
          <div
            className="card"
            key={data.url}
            style={{ width: "17rem", boxShadow: "0px 0px 2px #212121" }}
          >
            <img
              src={data?.urlToImage || '../../public/news_text.jpg'}
              onError={(e) => (e.target.src = '../../public/news_text.jpg')}
              className="card-img-top"
              alt="..."
              style={{ height: "160px" }}
            />
            <div className="card-body">
              <h5
                className="card-title"
                style={{ height: "75px", overflow: "hidden", fontSize: "20px" }}
              >
                {data?.title}{" "}
              </h5>
              <p
                className="card-text"
                style={{ height: "100px", overflow: "hidden" }}
              >
                {data?.description}
              </p>
              <a href={data?.url} className="btn btn-primary">
                Read More
              </a>
            </div>
          </div>
        ))}
      </div> : <div className="loading"></div> }
    </>
  );
};

export default memo(HomePage);
