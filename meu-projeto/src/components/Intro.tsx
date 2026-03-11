import '../assets/intro.css'

function message() {
    alert("You don't meet our requirements.")
}

function Intro() {
    return(
        <div className="intro">
            <h1 className='intro-content'>Welcome to Tinho Inc.</h1>
            <em className='intro-content' >Where your dreams come true</em>
            <button className='intro-content' onClick={message}>Join now!</button>
        </div>
    );
}

export default Intro;