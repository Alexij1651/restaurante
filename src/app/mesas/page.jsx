import { CardMesa, Card2Mesa, CreateMesa, DeleteMesa, UpdateMesa, ViewMesa } from '@/components/mesas'
import { getMesas, getMesasSinCamarero, getMesasSinProductor } from '@/lib/data/mesas'
import { getCamarerosIdNombre } from '@/lib/data/camareros'
import { getProductosIdNombre } from '@/lib/data/productos'
import { Suspense } from 'react'
import { List, List2, Table, Spinner } from '@/components/simpleui'
import Link from 'next/link'


export default function Page() {
    return (
        <div className='container mx-auto px-4 py-10 flex flex-col'>

            <h1 className='px-4 pb-2 text-4xl text-amber-700 dark:text-amber-400 font-bold mb-8 border-b-4 border-amber-200 dark:border-stone-700'>MESAS</h1>

            <Suspense fallback={<Spinner />}>
                <Content />
            </Suspense>

            <h2 className='mt-10 text-2xl text-amber-700 dark:text-amber-400 font-bold'>MESAS SIN CAMARERO</h2>

            <Suspense fallback={<Spinner />}>
                <SinCamarero />
            </Suspense>

            <h2 className='mt-10 text-2xl text-amber-700 dark:text-amber-400 font-bold'>MESAS SIN PRODUCTOR</h2>

            <Suspense fallback={<Spinner />}>
                <SinProductor />
            </Suspense>

        </div>
    )
}



const Content = async () => {
    const [mesas, productosIdNombre, camarerosIdNombre] = await Promise.all([
        getMesas(),
        getProductosIdNombre(),
        getCamarerosIdNombre()
    ])

    const data = mesas.map(m => ({
        ...m,
        fecha_alta: m.fecha_alta?.toISOString().split('T')[0],
        productosIdNombre,
        camarerosIdNombre
    }))

    return (
        <List2
            prefix="/mesas"
            card={Card2Mesa}
            data={data}
            columns={[
                { name: "nombre", label: "Nombre" },
                { name: "descripcion", label: "Descripción" },
                { name: "fecha_alta", label: "Fecha de alta" }
            ]}
            actions={[
                ViewMesa,
                UpdateMesa,
                DeleteMesa
            ]}
            sort="nombre"
        >
            <div className="flex justify-between">
                <h2 className="text-2xl text-center inline"></h2>
                <CreateMesa data={{ productosIdNombre: productosIdNombre, camarerosIdNombre: camarerosIdNombre }} />
            </div>
        </List2>
    )
}



const SinCamarero = async () => {
    const mesas = await getMesasSinCamarero();

    return (
        <div className='text-xl'>
            {mesas?.length ? (
                <ul className='list-disc list-inside'>
                    {mesas.map((mesa) => (
                        <li key={mesa.id}>
                            <Link href={"/mesas/" + mesa.id} className='text-amber-700 dark:text-amber-400 hover:underline hover:underline-offset-4' prefetch>
                                {mesa.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay mesas sin camarero.</p>
            )}
        </div>
    )
}


const SinProductor = async () => {

    const mesas = await getMesasSinProductor()

    return (
        <div className='text-xl'>
            {mesas?.length ? (
                <ul className='list-disc list-inside'>
                    {mesas.map((mesa) => (
                        <li key={mesa.id}>
                            <Link href={"/mesas/" + mesa.id} className='text-amber-700 dark:text-amber-400 hover:underline hover:underline-offset-4' prefetch>
                                {mesa.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay mesas sin productor.</p>
            )}
        </div>
    )
}
