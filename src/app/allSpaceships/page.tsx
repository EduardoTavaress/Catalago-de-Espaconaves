import Link from "next/link"
import data from "../../data/spaceships.json"

export default function allSpaceships () {

    return (


    <main>

        <h1>Todas as Espaçonaves</h1>
       
       <ul>

        {data.map(item => (
            <li key={item.id}>

            <Link className="btn"  href={`/allSpaceships/${item.id}`}>{item.name}</Link>

            </li>
        ))}
       </ul>

    </main>
    )
}