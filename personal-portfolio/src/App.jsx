import './App.css'
 function Header(){
  return(
    <header>
      <h1>
        My Portfolio
      </h1>
      <p>Welcome to my Website</p>
    </header>
  );
}
function About(){
  return(
    <section>
      <h2>About Me</h2>
      <p>I am a Web Developer.</p>
    </section>
  );
}
function Skills(){
  return(
    <section>
      <h2>My Skills</h2>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React JS</li>
      </ul>
    </section>
  );
}
function Projects(){
  return(
    <section>
      <h2>My Projects</h2>
      <ul>
        <li>Students Dashboard</li>
        <li>Personal Portfolio</li>
        <li>Business Website</li>
      </ul>
    </section>
  );
}
function App(){
  return(
    <div>
      <Header/>
      <About/>
      <Skills/>
      <Projects/>
    </div>
  );
}
export default App;