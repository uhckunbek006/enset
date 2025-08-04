import { useSelector } from 'react-redux'
import './Home.scss'
const Home = () => {
	const {products} = useSelector((s) => s.productsApp)
	
	return (
		<section id='home'>
			<div className='container'>
				<div className='home'>
					<h1>HOME</h1>
				</div>
			</div>
		</section>
	)
}

export default Home
