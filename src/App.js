import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Greet from './components/Greet';
import Student from './components/Student';
import Greet2 from './components/Greet2';

function App() {
  var greetMgs = "Hello, welcome to React Component Demo! - From App Component";
  var name = "John Doe";
  var age = 25;
  var salary = 50000;

  var StudentsList = [
    { id: 1, name: "John Doe", age: 20 },
    { id: 2, name: "Jane Smith", age: 22 },
    { id: 3, name: "Alice Johnson", age: 19 }
  ];

  return (
    <div>
      <h1 className='text-center text-primary'>Welcome to React Component Demo!</h1>
      <p className='text-center text-secondary'>This is a simple React application.</p>
      <div>
        <Greet message={greetMgs}  />
      </div>
      <div>
        <Student students={StudentsList} />
      </div>
      <div>
        <Greet2 name={name} age={age} salary={salary} Address='Hyderabad' />
      </div>
    </div>
  );
}

export default App;
