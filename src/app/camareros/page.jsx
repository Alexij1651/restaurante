import { List, Spinner } from '@/components/simpleui'
import { CardCamarero, CreateCamarero, DeleteCamarero, UpdateCamarero, ViewCamarero } from '@/components/camareros'
import { getMesasIdNombre } from '@/lib/data/mesas'
import { getCamareros, getCamarerosSinMesas } from '@/lib/data/camareros'
import { Suspense } from 'react'
import Link from 'next/link'



export default function Page() {
    return (
        <div className='container mx-auto px-4 py-10 flex flex-col'>

            <h1 className='px-4 pb-2 text-4xl text-amber-700 dark:text-amber-400 font-bold mb-8 border-b-4 border-amber-200 dark:border-stone-700'>CAMAREROS</h1>

            <Suspense fallback={<Spinner />}>
                <Content />
            </Suspense>

            <h2 className='mt-10 text-2xl text-amber-700 dark:text-amber-400 font-bold'>CAMAREROS SIN MESAS</h2>

            <Suspense fallback={<Spinner />}>
                <SinMesas />
            </Suspense>

        </div>
    )
}



const Content = async () => {
    const [camareros, mesasIdNombre] = await Promise.all([
        getCamareros(),
        getMesasIdNombre()
    ])

    const data = camareros.map(p => ({ ...p, mesasIdNombre }))

    // console.log(JSON.stringify(data, null, 2))


    return (
        <List
            prefix="/camareros"
            card={CardCamarero}
            data={data}
            columns={[
                { name: "nombre", label: "Nombre" },
                { name: "turno", label: "Turno" },
                { name: "telefono", label: "Telefono" }
            ]}
            actions={[
                ViewCamarero,
                UpdateCamarero,
                DeleteCamarero
            ]}
            sort="nombre"
        >
            <div className="flex justify-between">
                <h2 className="text-2xl text-center inline"></h2>
                <CreateCamarero data={{ mesasIdNombre: mesasIdNombre }} />
            </div>
        </List>
    )

}




const SinMesas = async () => {
    const camareros = await getCamarerosSinMesas()
    return (
        <div className='text-xl'>
            {camareros?.length > 0 ? (
                <ul className='list-disc list-inside'>
                    {camareros.map((camarero) => (
                        <li key={camarero.id}>
                            <Link prefetch href={"/camareros/" + camarero.id} className='text-amber-700 dark:text-amber-400 hover:underline hover:underline-offset-4'>
                                {camarero.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay camareros sin mesas.</p>
            )}
        </div>
    )
}