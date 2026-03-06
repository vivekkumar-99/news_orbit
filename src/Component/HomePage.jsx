import { memo, useEffect, useRef, useState } from "react";

const HomePage = () => {
  const [category, setCategory] = useState("general");
  const apiKey = "a09fea244dc94ce882b2bc246f3b5f43";
  const api = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(true);
  const [display, setDisplay] = useState('')
  const [darkMode, setDarkMode] = useState(true);
  const [bgColor, setBgColor] = useState('')
  const [fontColor, setFontColor] = useState('')

  const handleMenu =() =>{
    if(showMenu) {
      setDisplay('block')
      setShowMenu(false)
    }else {
      setDisplay('none')
      setShowMenu(true)
    }
  }

  const handleDarkMode = () => {
    if(darkMode) {
      document.body.classList.add('darkMode')
      setDarkMode(false)
      setBgColor("black")
      setFontColor('white')
    }else {
      document.body.classList.remove('darkMode')
      setDarkMode(true)
      setBgColor("white")
      setFontColor('black')
    }
  }

  const getApiData = async () => {
    setLoading(false);
    try {
      const response = await fetch(api);
      const data = await response.json();
      setApiData(data.articles);
    } catch (error) {
      console.log("Somethings error:" + error);
    } finally {
      setLoading(true);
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
         <div className="darkModeBox">
          { darkMode ? <i onClick={handleDarkMode} className="fa-solid fa-moon"></i> :<i onClick={handleDarkMode} class="fa-solid fa-sun"></i>}
        </div>
        <div className="linksBox">
          <ul>
            <li onClick={() => setCategory("technology")}>Technology</li>
            <li onClick={() => setCategory("business")}>Business</li>
            <li onClick={() => setCategory("health")}>Helth</li>
            <li onClick={() => setCategory("sports")}>Sport</li>
            <li onClick={() => setCategory("entertainment")}>Entertainment</li>
           
          </ul>
          <div> { showMenu ? <i onClick={handleMenu} className="fa-solid fa-bars menuBar"></i> : <i onClick={handleMenu} class="fa-solid fa-xmark"></i> }</div>
        </div>
       
      </div>

      {/*  here is end navbar section  */}

      {/* here is start hamberger section  */}

      <div className="menuContainer" style={{display : display}}>
        <ul>
          <li onClick={() => setCategory("technology")}>Technology</li>
          <li onClick={() => setCategory("business")}>Business</li>
          <li onClick={() => setCategory("health")}>Helth</li>
          <li onClick={() => setCategory("sports")}>Sport</li>
          <li onClick={() => setCategory("entertainment")}>Entertainment</li>
        </ul>
      </div>

      {/* here is start hamberger section  */}

      {/*  here is start hero section  */}

      <div className="hero-section">
        <h1 style={{color: fontColor}}>
          Latest <span>News</span>
        </h1>
      </div>

      {/*  here is end hero section  */}

      {/*  here is start main section  */}

      {loading ? (
        <div className="mainSection">
          {apiData.map((data) => (
            <div 
              className="card"
              key={data.url}
              style={{ width: "17rem", boxShadow: "0px 0px 4px #2a2a2a", backgroundColor : bgColor, border : '1px solid #fff', color : fontColor }}
            >
              <img
                src={data?.urlToImage || "../../public/news_text.jpg"}
                onError={(e) => (e.target.src = "../../public/news_text.jpg")}
                className="card-img-top"
                alt="..."
                style={{ height: "160px" }}
              />
              <div className="card-body">
                <h5
                  className="card-title"
                  style={{
                    height: "75px",
                    overflow: "hidden",
                    fontSize: "20px",
                  }}
                >
                  {data?.title}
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
        </div>
      ) : (
        <div className="loading"></div>
      )}

      {/*  here is end main section */}

      {/*  here is start footer section  */}

      <div className="footerContainer">
        <div className="aboutSection footerItem">
          <h1>About Section</h1>
          <p>
            Welcome to SyntaxPro News, your trusted source for accurate, timely,
            and insightful news from around the world. We are committed to
            delivering high-quality journalism that keeps our readers informed
            about the latest developments in technology, business, sports,
            entertainment, health, and global affairs.
          </p>
        </div>
        <div className="contactSection footerItem">
          <h1>Contact Us</h1>
          <ul>
            <li>Mo. +91 9616796434</li>
            <li>Ph. 123-834-99</li>
            <li>Email : selectvivek99@gmail.com</li>
          </ul>
        </div>
        <div className="categoriesSection footerItem">
          <h1>Categories</h1>
          <ul>
            <li
              onClick={() => setCategory("technology")}
              style={{ cursor: "pointer" }}
            >
              Technology
            </li>
            <li
              onClick={() => setCategory("business")}
              style={{ cursor: "pointer" }}
            >
              Business
            </li>
            <li
              onClick={() => setCategory("health")}
              style={{ cursor: "pointer" }}
            >
              Health
            </li>
            <li
              onClick={() => setCategory("sport")}
              style={{ cursor: "pointer" }}
            >
              Sports
            </li>
            <li
              onClick={() => setCategory("entertainment")}
              style={{ cursor: "pointer" }}
            >
              Entertainment
            </li>
          </ul>
        </div>
        <div className="socialMediaSection footerItem">
          <h1>Social Media Links</h1>
          <ul>
            <li>
              <a href="https://www.instagram.com/mr_vicky_7396?igsh=eWh1czk0MGxkbzhx" target="_blank">
                <i className="fa-brands fa-square-instagram"></i>
              </a>
              <span>Instgram</span>
            </li>
            <li>
              <a href="https://www.facebook.com/share/181hw3xTyA/" target="_blank">
                <i className="fa-brands fa-square-facebook"></i>
              </a>
              <span>Facebook</span>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/vivek-kumar-683500316?utm" target="_blank">
                <i className="fa-brands fa-square-linkedin"></i>
              </a>
              <span>Linkedin</span>
            </li>
            <li>
              <a href="https://github.com/vivekkumar-99" target="_blank">
                <i className="fa-brands fa-square-github"></i>
              </a>
              <span>Github</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="copyright">
        <p>
          © 2026 SyntaxPro News. All Rights Reserved. The content published on
          this website is protected by copyright laws and may not be reproduced
          without permission.
        </p>
      </div>
    </>
  );
};

export default memo(HomePage);
