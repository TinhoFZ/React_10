import '../assets/footer.css'

function Footer() {
    return(
        <div className='footer'>
            <p>Powered by <a href='https://react.dev/'>React</a> + <a href='https://vite.dev/'>Vite</a></p>
            <div className='links'>
                <a href='#'>Help</a>
                <a href='#'>Terms of Service</a>
                <a href='#'>Privacy</a>
                <a href='#'>Report a bug</a>
            </div>
        </div>
    )
}

export default Footer;