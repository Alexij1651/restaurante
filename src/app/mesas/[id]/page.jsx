import { Spinner } from '@/components/simpleui'
import { DeleteMesa, UpdateMesa } from '@/components/mesas'
import { getMesa, getMesasIdNombre } from '@/lib/data/mesas'
import { getCamarerosIdNombre } from '@/lib/data/camareros'
import { getProductosIdNombre } from '@/lib/data/productos'
import { Suspense, ViewTransition } from "react"
import { ArrowLeft, Armchair } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { BackLink } from '@/components/simpleui'
import { notFound } from 'next/navigation'
import { defaultImage } from '@/lib/constants'

export async function generateStaticParams() {
    const mesas = await getMesasIdNombre()
    if (!mesas) return []

    return mesas.map((mesa) => ({
        id: String(mesa.id),
    }))
}

export default function Page({ params }) {

    return (
        <div className='container mx-auto px-4 py-10'>

            <h1 className='px-4 pb-2 mb-8 border-b-4 border-amber-200 dark:border-stone-700 text-4xl text-amber-700 dark:text-amber-400 font-bold'>INFORMACIÓN DE MESA</h1>

            <Suspense fallback={<Spinner />}>
                <Content params={params} />
            </Suspense>
        </div>
    )
}



const Content = async ({ params }) => {
    const { id } = await params

    const [mesa, productosIdNombre, camarerosIdNombre] = await Promise.all([
        getMesa(id),
        getProductosIdNombre(),
        getCamarerosIdNombre(),
    ])

    if (!mesa) notFound()

    mesa.productosIdNombre = productosIdNombre
    mesa.camarerosIdNombre = camarerosIdNombre

    const data = { ...mesa, fecha_alta: mesa?.fecha_alta?.toISOString().split('T')[0] }



    return (
        <>
            <BackLink className="mb-2 self-start size-10 grid place-content-center rounded-full border border-amber-500 text-amber-700 bg-amber-200 hover:bg-amber-500 hover:text-white hover:cursor-pointer" >
                <ArrowLeft />
            </BackLink>


            <ViewTransition name={`mesa-foto-${data.id}`}>
                <Image
                    src={data.foto || defaultImage}
                    alt={mesa.nombre}
                    width={384}
                    height={320}
                    priority
                    className="w-full max-w-sm h-80 object-cover rounded-xl shadow-md"
                />
            </ViewTransition>

            <div className='flex justify-between mt-10'>

                <div className="flex flex-col gap-4 text-xl">

                    <p className='text-3xl flex items-center gap-2'>
                        <Armchair className="size-10 shrink-0" />{mesa.nombre}
                    </p>
                    <p className='text-stone-400'>{mesa.descripcion}</p>

                    <p className='text-stone-400'>Nació el {new Intl.DateTimeFormat("es-ES", {
                        dateStyle: "full",
                        timeZone: "Europe/Madrid",
                    }).format(mesa.fecha_alta)}</p>

                    {/* <p>Nació en {mesa.fecha_alta.toISOString().split('T')[0]}</p> */}
                    <p className='font-bold'>Camarero</p>
                    <p>
                        {mesa.camarero?.nombre
                            ? <Link prefetch href={'/camareros/' + mesa.camarero.id} className='text-amber-700 dark:text-amber-400 hover:underline hover:underline-offset-4'>
                                {mesa.camarero.nombre}
                            </Link>
                            : "(Sin camarero)"
                        }
                    </p>

                    <p className='font-bold'>Productos administradas</p>
                    {mesa.productos.length > 0
                        ? < ul className='text-left list-disc list-inside text-amber-700 dark:text-amber-400'>
                            {mesa.productos.map(producto => (
                                <Link prefetch href={'/productos/' + producto.id} key={producto.id} className='text-amber-700 dark:text-amber-400 hover:underline hover:underline-offset-4'>
                                    <li>{producto.nombre}</li>
                                </Link>
                            ))}
                        </ul>
                        : "(Sin productos)"
                    }
                </div>

                <div className='flex gap-2'>
                    <UpdateMesa data={data} />
                    <DeleteMesa data={data} />
                </div>
            </div >

        </>
    )
}