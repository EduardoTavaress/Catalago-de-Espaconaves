"use client"

import { useParams } from 'next/navigation'
import data from '../../../data/spaceships.json'
import Link from 'next/link'

export default function categorySpaceships () {
    const params = useParams()
    const category = params.id

    const filteredSpaceships = data.filter(item => item.category === category)

    return (
        <main>

            <h1>{category}</h1>

            <ul>

                {filteredSpaceships.map(item => (

                    <li key={item.id}>

                        <Link className='btn' href={`/allSpaceships/${item.id}`}>{item.name}</Link>

                    </li>

                ))}

            </ul>

        </main>
    )
}