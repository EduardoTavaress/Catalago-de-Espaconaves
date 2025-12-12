import Link from 'next/link'
import data from '../../data/spaceships.json'

export default function PageCategory () {

    const categories = [...new Set(data.map(item => item.category))]

    return (
        <main>

            <h1>Categorias</h1>

        <ul>

           {categories.map(category => (

            <li key={category}>
            
                <Link className='btn' href={`/category/${category}`}>{category}</Link>
            
            </li>
           ))}           

        </ul>
        </main>
    )
}