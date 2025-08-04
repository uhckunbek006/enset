import { Link } from 'react-router-dom'
import headerLogo from '../../assets/img/headerLogo.png'
import './Header.scss'
import { FaRegUser } from 'react-icons/fa'
import { CiHeart } from 'react-icons/ci'
import { AiOutlineShoppingCart } from 'react-icons/ai'

const Header = () => {
	return (
		<header id='header'>
			<div className='container'>
				<div className='header'>
					<Link to={'/Admin'}>
						<img src={headerLogo} alt='' />
					</Link>
					<div className='header--nav'>
						<Link to={'/'}>HOME</Link>
						<Link to={'/Products'}>PRODUCTS</Link>
						<Link to={'/'}>ABOUT</Link>
					</div>
					<div className='header--icons'>
						<Link to={'/'}>
							<FaRegUser />
						</Link>
						<Link to={'/'}>
							<CiHeart />
						</Link>
						<Link to={'/'}>
							<AiOutlineShoppingCart />
						</Link>
					</div>
				</div>
			</div>
		</header>
	)
}

export default Header
