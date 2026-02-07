// function Greet2({name, age, salary}) { Destructuring props for cleaner code
function Greet2(props) {
    return (
        <div>
            <h2 className="text-center text-danger">This is Component Greet2</h2>
            <h1>Name: {props.name}, Age: {props.age}, Salary: ${props.salary}, Address: {props.Address}</h1>
        </div>
    );
}

export default Greet2;
