import { useState } from 'react'
import './Admin.scss'
import { FiUpload } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { addProducts } from '../../Redux/productsSlice'

const Admin = () => {
	const [name, setName] = useState('')
	const [price, setPrice] = useState('')
	const [description, setDescription] = useState('')
	const [brand, setBrand] = useState('')
	const [available, setAvailable] = useState('')
	const [image, setImage] = useState(null)
	const [finish, setFinish] = useState(false)

	const dispatch = useDispatch()

	const handleChange = (event) => {
		const file = event.target.files[0]
		if (file) {
			setImage(URL.createObjectURL(file))
		}
	}

	function addProduct() {
		const newProducts = {
			id: Date.now(),
			name,
			price,
			description,
			brand,
			available,
			image,
		}
		dispatch(addProducts(newProducts))
		setAvailable("")
		setBrand("")
		setDescription("")
		setName("")
		setImage(null)
		setPrice("")
		setFinish(false)
	}

	function previewData() {
		// if (
		// 	name.trim() === '' ||
		// 	price.trim() === '' ||
		// 	description.trim() === '' ||
		// 	brand.trim() === '' ||
		// 	available.trim() === '' ||
		// 	!image
		// ) {
		// 	alert('Заполни все поля, включая фото')
		// 	return
		// }

		setFinish(true)
	}

	return (
		<section id='admin'>
			<div className='container'>
				<div className='admin'>
					<div className='admin--top'>
						<h2>PRODUCT INFORMATION</h2>
						<div className='admin--top__content'>
							<div className='admin--top__content--forms'>
								<div className='admin--top__content--forms__label'>
									<label htmlFor='productName'>PRODUCT NAME:</label>
									<input
										type='text'
										id='productName'
										onChange={(e) => setName(e.target.value)}
										value={name}
									/>
								</div>
								<div className='admin--top__content--forms__label'>
									<label htmlFor='productPrice'>PRODUCT PRICE:</label>
									<input
										type='number'
										id='productPrice'
										onChange={(e) => setPrice(e.target.value)}
										value={price}
									/>
								</div>
								<div className='admin--top__content--forms__label'>
									<label htmlFor='productDescription'>
										PRODUCT DESCRIPTION:
									</label>
									<input
										type='text'
										id='productDescription'
										onChange={(e) => setDescription(e.target.value)}
										value={description}
									/>
								</div>
								<div className='admin--top__content--forms__label'>
									<label htmlFor='productBrand'>PRODUCT BRAND:</label>
									<input
										type='text'
										id='productBrand'
										onChange={(e) => setBrand(e.target.value)}
										value={brand}
									/>
								</div>
								<div className='admin--top__content--forms__label'>
									<label htmlFor='available'>NO.OF BATCHES AVAILABLE:</label>
									<input
										type='text'
										id='available'
										onChange={(e) => setAvailable(e.target.value)}
										value={available}
									/>
								</div>
							</div>
							<div className='admin--top__content--files'>
								<label htmlFor='file-upload' className='upload-label'>
									UPLOAD PRODUCT IMAGE:
								</label>

								<label htmlFor='file-upload' className='upload-icon'>
									<FiUpload />
								</label>

								<input
									type='file'
									id='file-upload'
									accept='image/*'
									onChange={handleChange}
									style={{ display: 'none' }}
								/>

								<button onClick={() => previewData()}>PREVIEW PRODUCT</button>
							</div>
						</div>
					</div>

					{finish && (
						<div className='admin--bottom'>
							<h2>PRODUCT PREVIEW</h2>
							<div className='admin--bottom__content'>
								<div className='admin--bottom__content--forms'>
									<div className='admin--bottom__content--forms__label'>
										<label htmlFor='productName'>PRODUCT NAME:</label>
										<input type='text' id='productName' value={name} />
									</div>
									<div className='admin--bottom__content--forms__label'>
										<label htmlFor='productPrice'>PRODUCT PRICE:</label>
										<input type='number' id='productPrice' value={price} />
									</div>
									<div className='admin--bottom__content--forms__label'>
										<label htmlFor='productDescription'>
											PRODUCT DESCRIPTION:
										</label>
										<input
											type='text'
											id='productDescription'
											value={description}
										/>
									</div>
									<div className='admin--bottom__content--forms__label'>
										<label htmlFor='productBrand'>PRODUCT BRAND:</label>
										<input type='text' id='productBrand' value={brand} />
									</div>
									<div className='admin--bottom__content--forms__label'>
										<label htmlFor='available'>NO.OF BATCHES AVAILABLE:</label>
										<input type='text' id='available' value={available} />
									</div>
								</div>
								<div className='admin--bottom__content--files'>
									<label htmlFor='file-upload' className='upload-label'>
										UPLOAD PRODUCT IMAGE:
									</label>

									<img
										src={image}
										alt='выбранное фото'
										width={100}
										height={100}
										style={{
											display: image ? 'block' : 'none',
										}}
									/>

									<input
										type='file'
										id='file-upload'
										accept='image/*'
										onChange={handleChange}
										style={{ display: 'none' }}
									/>

									<button onClick={() => addProduct()}>POST PRODUCT</button>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</section>
	)
}

export default Admin
