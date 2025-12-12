"use client"

import { useParams, useRouter } from 'next/navigation'
import data from '../../../data/spaceships.json'
import Image from 'next/image'

export default function showDetails () {
    const params = useParams()
    const router = useRouter()
   
    const id = Number(params.id)
    const spaceships = data.find(item => item.id === id );
    
    
    if (!spaceships) {
        return <div>Espaçonave não encontrada</div>
    }

    const fistItem = id === data[0].id
    const lastItem = id === data[data.length - 1].id

    return (
        <main>
            <h1>{spaceships.name}</h1>
            <p>
            <Image src={spaceships.imageUrl} alt={spaceships.name} width={800} height={600} />
            </p>
            <p><strong>Modelo: </strong>{spaceships.model}</p>
            <p><strong>categoria: </strong>{spaceships.category}</p>
            <p>{spaceships.description}</p>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '1rem'
            }}>
                
            <button className='btn' onClick={() => router.push('/allSpaceships')}>Voltar para Espaçonaves</button>


            <div style={{ display: 'flex', gap: '1rem' }}>

                {!fistItem && (
                    <button className='btn' onClick={() => router.push(`/allSpaceships/${id - 1}`)}>
                        Voltar
                    </button>
                )}
                {!lastItem && (
                    <button className='btn' onClick={() => router.push(`/allSpaceships/${id + 1}`)}>
                        Próxima
                    </button>

                )}

            </div>
            </div>

        </main>
    )
}