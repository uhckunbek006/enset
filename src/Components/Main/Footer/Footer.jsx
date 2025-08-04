import footerLogo1 from '../../../assets/img/footerlogo1.svg'
import footerLogo2 from '../../../assets/img/footerlogo2.svg'
import './Footer.scss'
const Footer = () => {
	return (
		<footer id='footer'>
			<div className='container'>
				<div className='footer'>
					<div className='footer--left'>
						<h3>OFFERS AND TRENDS</h3>
						<h2>Newsletter Application</h2>
						<p>
							Enter your email address and let us notify you <br /> about news
							and discounts...
						</p>
						<div className='footer--left__forms'>
							<input type='text' />
							<button>SIGN UP</button>
						</div>
					</div>
					<div className='footer--right'>
						<h3>STAY UP TO DATE</h3>
						<h2>Follow Us</h2>
						<p>
							Become part of our friends on social networks and <br /> find out
							first about the discounts and novelties that <br /> we announce...
						</p>
						<div className='footer--right__icons'>
							<img src={footerLogo1} alt='footerLogo' />
							<img src={footerLogo2} alt='footerLogo' />
						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
