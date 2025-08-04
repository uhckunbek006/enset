import { Route, Routes } from 'react-router-dom'
import './App.scss'
import Header from './Components/Header/Header'
import Main from './Components/Main/Main'
import Admin from './Components/Admin/Admin'
import Products from './Components/Products/Products'

function App() {
	const routers = [
		{ id: 1, path: '/', element: <Main /> },
		{ id: 2, path: '/Admin', element: <Admin /> },
		{ id: 3, path: '/Products', element: <Products /> },
	]
	return (
		<div className='App'>
			<Header />
			<Routes>
				{routers.map((router) => (
					<Route key={router.id} path={router.path} element={router.element} />
				))}
			</Routes>
		</div>
	)
}

export default App
