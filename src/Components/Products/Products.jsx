import { TiMediaPlayOutline } from 'react-icons/ti'
import { useSelector } from 'react-redux'
import './Products.scss'

const Products = () => {
	const { products } = useSelector((s) => s.productsApp)
	console.log(products);
	
	return (
		<section id='products'>
				<div className='products'>
					<div className='products--nav'>
						<div className="products--nav__category">
							<h2>CATEGORY</h2>
							<h4><TiMediaPlayOutline />MALE PERFUMES</h4>
							<h4><TiMediaPlayOutline />FEMALE PERFUMES</h4>
							<h4><TiMediaPlayOutline />UNISEX</h4>
						</div>
						<div className="products--nav__price">
							<h2>PRICE</h2>
							<input type="range"/>
							<p>Price:0-25.000 <span>Filter</span></p>
						</div>
						<div className="products--nav__brand">
							<h2>BRAND</h2>
							<h4><TiMediaPlayOutline />DIOR</h4>
							<h4><TiMediaPlayOutline />VERSACE</h4>
							<h4><TiMediaPlayOutline />PRADA</h4>
							<h4><TiMediaPlayOutline />TOM FORD</h4>
						</div>
						<div className="products--nav__type">
							<h2>TYPE</h2>
							<h4><TiMediaPlayOutline />ELIXIR</h4>
							<h4><TiMediaPlayOutline />COLOGNE</h4>
							<h4><TiMediaPlayOutline />PERFUME</h4>
							<h4><TiMediaPlayOutline />EAU DE TOILETTE</h4>
						</div>
					</div>
					<div className='products--content'>
						{
							products.map((product) => (
								<div className="products--content__card">
									<img src={product.image} alt={product.name} />
									<h3>{product.name}</h3>
									<h4>{product.price} ден.</h4>
									<button>ADD TO BASKET</button>
								</div>
							))
						}
					</div>
				</div>
		</section>
	)
}

export default Products
