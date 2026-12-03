import './App.css'
import {useState} from "react";


function Header() {
  return (
    <header className="header">
      <div className="avatar">NZ</div>

      <h1>Student Dashboard</h1>

      <p className="welcome-text">
  Your Journey to Becoming a Frontend Developer
</p>

      <span className="status-badge">
        React JS Learner
      </span>
    </header>
  );
}

function Stats() {
  const completedLessons = 12;
const remainingLessons = 13;
const totalLessons = completedLessons + remainingLessons;
const progress = Math.round((completedLessons / totalLessons) * 100);
  return (
    <div className="stats">
      <div className="stat-card">
        <span>📚</span>
        <h3>{completedLessons}</h3>
        <p>Completed Lessons</p>
      </div>

      <div className="stat-card">
        <span>🎯</span>
       <h3>{remainingLessons}</h3>
        <p>Remaining Lessons</p>
      </div>

      <div className="stat-card">
        <span>📊</span>
      <h3>{progress}%</h3>
        <p>Progress</p>
        <p>
  {progress >= 50 ? "Great Progress!" : "Keep Learning!"}
</p>
        <div className="stats-progress">
  <div
    className="stats-progress-fill"
    style={{ width: `${progress}%` }}
  ></div>
</div>
      </div>
    </div>
  );
}
function Skills(){
  return(
    <div className="skills">
      <h2>My Skills</h2>

      <p>HTML</p>
      <div className="skill-bar">
        <div className="skill-fill html"></div>
      </div>

      <p>CSS</p>
      <div className="skill-bar">
        <div className="skill-fill css"></div>
      </div>

      <p>JavaScript</p>
      <div className="skill-bar">
        <div className="skill-fill javascript"></div>
      </div>

      <p>React JS</p>
      <div className="skill-bar">
        <div className="skill-fill react"></div>
      </div>
    </div>
  );
}
function Projects(){
  return(
    <div className="projects">
      <h2>My Projects</h2>
   

      <div className="project-card">
        <h3>Student Dashboard</h3>
        <p>React JS Dashboard Project</p>
      </div>

      <div className="project-card">
        <h3>Personal Portfolio</h3>
        <p>My Personal Website</p>
      </div>

      <div className="project-card">
        <h3>Business Website</h3>
        <p>Professional Business Website</p>
      </div>
    </div>
  );
}
function StudentInfo({name,course}){
  const [count ,setCount] = useState (0);
  const [studentName , setStudentName]= useState("");
  const [email , setEmail] = useState("");
  const [password , setPassword] = useState("");
  const [showPassword , setShowPassword] = useState(false);
  const completed = 12;
  const total = 25;
  const Remaining = total-completed;
  const role = "Frontend Developer";
  const country = "Pakistan";
  
  return(
    <div className="Student-Info">
      <h2 style={{color: "blue", fontSize:"30px"}}>{name}</h2>

     <form onSubmit={(e)=> {
      e.preventDefault();
      if(studentName === ""|| email === "" || password === ""){
        alert("please fill all fields!");
      }else{
        alert("form submitted successfully!");
      }
     }}>
       <input type="text" placeholder="Enter Your Name"
      value={studentName} onChange={(e)=> setStudentName(e.target.value)}/>

 <button type="button" onClick={()=> setStudentName("")}>Clear Name</button>

      <p>Name: Characters{studentName.length}</p>

      

    <input type="email" placeholder="Enter your Email"
    value={email} onChange={(e)=> setEmail(e.target.value)}/>

    <button type="button" onClick={()=> setEmail("")}>Clear Email</button>

    <input type={showPassword ? "text" : "password"}
     placeholder="enter password "
    value={password}
    onChange={(e)=> setPassword(e.target.value)}/>

    <button type="button" onClick={()=> setShowPassword(!showPassword)}>Show/Hide</button>

    <button type="submit">Submit</button>

    <button type="button" disabled={studentName === "" || email === ""}>Continue</button>
     </form>

      <p>{course}</p>
     <p>Progress: {completed/total*100}%</p>

<div className="progress-bar">
  <div
    className="progress-fill"
    style={{width: `${completed/total*100}%`}}
  ></div>
</div>
      <p>role:{role}</p>
      <p>country:{country}</p>
      <p>Remaining:{Remaining}</p>
     <div className="counter-box">
  <h2>Practice Counter</h2>
  <p>Button clicks: {count}</p>

  <button onClick={() => setCount(count + 1)}>
    Increase Count
  </button>

  <button onClick={() => setCount(0)}>
    Reset Counter
  </button>
</div>
    </div>
  );
}


function App() {
  return (
    <div>
      <Header />

      <main className="main-content">
        <Stats />
        <StudentInfo />
        <Skills />
        <Projects />
      </main>

      <Footer />
    </div>
  );
}
function Footer(){
  return(
    <footer>
      <p>© 2026 Student Dashboard</p>
    </footer>
  );
}
export default App;