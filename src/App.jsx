import React from "react";
import "../src/App.css";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav>
        <div className="navbar">
          <ul className="navbarlink">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
            <button>Hire me</button>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="imgsection" id="home">
        <div className="imgsection1">
          <div className="imgsection1head">
            <h1>Hello</h1>
            <h1>My self Suhani Kanani</h1>
          </div>
          <div className="imgsection1hero">
            <h1>
              I'm a web <br /> Developer
            </h1>
          </div>
          <br />
          <div className="imgsection1hero2">
            <a href="Suhani kanani Resume(coding).pdf" className="resume-btn" download>
              📄 Download My Resume
            </a>

          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience">
        <div className="experience1">
          <h1 className="exp1t1">1</h1>
          <span className="exp1t2">
            <p>YEARS OF <br /> EXPERIENCE</p>
          </span>
        </div>
        <div className="experience2">
          <h1 className="exp2t1">5</h1>
          <span className="exp2t2">
            <p>PROJECTS COMPLETED <br /> AROUND THE WORLD</p>
          </span>
        </div>
        <div className="experience3">
          <img src="html5.png" alt="HTML" height="60" />
          <img src="css3.png" alt="CSS" height="65" />
          <img src="jquery.png" alt="jQuery" height="60" />
          <img src="c++.png" alt="c++" height="60" />
          <img src="react JS.png" alt="React" height="50" />
          <img src="JS.png" alt="JavaScript" height="60" />
          <img src="vs code.png" alt="VS Code" height="50" />
          <img src="node JS.png" alt="Node.js" height="55" />
        </div>
      </section>

      {/* About + Skills */}
      <section className="about" id="about">
        <div className="aboutsec1">
          <div className="aboutsect1">
            <h1>About me</h1>
          </div>
          <div className="aboutsect2">
            <p>
              As a Web Developer, I Am Responsible For<br />
              Designing And developing Web Pages. <br />
              My Primary Focus Is To Create Responsive, <br />
              User-Friendly Experience That Meet The Needs <br />
              Of A Diverse Online Audience.
            </p>
          </div>
        </div>
        <div className="aboutsec2" id="skills">
          <div className="skillsection">
            <div className="aboutsec2t1">
              <h1>My Skills</h1>
            </div>
            <div className="aboutsec2t2">
              <p>Technologies I've been working with Recently</p>
            </div>
            <div className="skillicons">
              <div className="skillicons1">
                <img src="html5.png" alt="HTML" height="60" />
                <img src="css3.png" alt="CSS" height="65" />
                <img src="JS.png" alt="JS" height="55" />
                <img src="jquery.png" alt="jQuery" height="60" />
                <img src="react JS.png" alt="React" height="55" />
              </div>
              <div className="skillicons1">
                <img src="node JS.png" alt="Node.js" height="60" />
                <img src="python.png" alt="Python" height="80" />
                <img src="vs code.png" alt="VS Code" height="50" />
                <img src="c++.png" alt="c++" height="70" />
                <img src="c language.png" alt="C" height="60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <div className="projectsection" id="projects">
        <div className="projectt1">
          <h1>My Projects</h1>
        </div>
        <div className="projectt2">
          <p>Some Things I've built so far</p>
        </div>
        <div className="projects">
          {[
            { img: "webpage1.png", title: "Stop Watch", desc: "Website is use for stop watch", href:"https://github.com/SuhaniKanani/stop-watch" },
            { img: "webpage2.png", title: "Book Store", desc: "book store where you can add or delete a book", href:"https://github.com/SuhaniKanani/BookStore_CRUDwithMongodb_usingMulter" },
            { img: "webpage3.png", title: "To Do List", desc: "To Do list for daily use", href:"https://github.com/SuhaniKanani/to_do_list_usingejs" },
            { img: "webpage4.png", title: "Weather API", desc: "Weather API where you can see weather of a city", href:"https://github.com/SuhaniKanani/weather-API" },
            { img: "webpage5.png", title: "Educational Website", desc: "I am just redesign the website", href:"https://github.com/SuhaniKanani/rnw-web/upload" },
          ].map((project, i) => (
            <div className="project1" key={i}>
              <div className="imgpart">
                <img src={project.img} alt={project.title} style={{ height: "120px", width: "170px", borderRadius: "5px" }} />
              </div>
              <div className="txtpart">
                <h4>{project.title}</h4>
                <p>{project.desc}</p>
                <button><a href={project.href}>View Code</a></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <section className="lastsection" id="contact">
        <div className="lastsec1">
          <div className="lastsechead">
            <h1>
              Let's Discuss <br /> something cool together
            </h1>
          </div>
          <div className="lastsecfooter">
            <p>I'm interested in... </p>
            <div className="btns">
              <div className="btn1">
                <button>Ecommerce Website</button>
                <button>Saas Website</button>
              </div>
              <div className="btn2">
                <button>Landing page</button>
                <button>Portfolio</button>
                <button>Blog Website</button>
              </div>
            </div>
          </div>
        </div>
        <div className="lastsec2">
          <input type="text" placeholder="Your Name" className="txt" />
          <input type="email" placeholder="Your Email" className="email" />
          <textarea rows="5" cols="51" placeholder="Your message" className="msg"></textarea>
          <button className="subtn">Submit</button>
        </div>
      </section>
    </div>
  );
}

export default App;

