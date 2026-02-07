function Greet(props) {
    return (
        <div>
            <h2 className="text-center text-success">This is Component Greet</h2>
            <h1>{props.message}</h1>
        </div>
    );
}

export default Greet;