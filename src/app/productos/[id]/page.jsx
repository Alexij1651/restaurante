import { Spinner } from '@/components/simpleui'
import { DeleteProducto, UpdateProducto } from '@/components/productos'
import { getMesasIdNombre } from '@/lib/data/mesas'
import { getProducto, getProductosIdNombre } from '@/lib/data/productos'
import { Suspense, ViewTransition } from "react"
import { ArrowLeft, UtensilsCrossed } from 'lucide-react'
import { BackLink } from '@/components/simpleui'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { defaultImage } from '@/lib/constants'




export async function generateStaticParams() {
    const productos = await getProductosIdNombre()
    if (!productos) return []

    return productos.map((producto) => ({
        id: String(producto.id),
    }))
}



export default async function Page({ params }) {
    return (
        <div className='container mx-auto px-4 py-10'>

            <h1 className='px-4 pb-2 mb-8 border-b-4 border-amber-200 dark:border-stone-700 text-4xl text-amber-700 dark:text-amber-400 font-bold'>INFORMACIÓN DE PRODUCTO</h1>


            <Suspense fallback={<Spinner />}>
                <Content params={params} />
            </Suspense>
        </div>
    )
}


const Content = async ({ params }) => {
    'use cache'
    const { id } = await params

    const [producto, mesasIdNombre] = await Promise.all([
        getProducto(id),
        getMesasIdNombre()
    ])

    if (!producto) notFound()

    producto.mesasIdNombre = mesasIdNombre



    return (
        <>
            <BackLink className="mb-2 self-start size-10 grid place-content-center rounded-full border border-amber-500 text-amber-700 bg-amber-200 hover:bg-amber-500 hover:text-white hover:cursor-pointer" >
                <ArrowLeft />
            </BackLink>

            <div className='flex justify-between mt-10'>

                <div className="flex flex-col gap-4 text-xl">

                    <p className='text-3xl flex items-center gap-2'>
                        <UtensilsCrossed className="size-10 shrink-0" />{producto.nombre}
                    </p>

                    <p className='text-stone-400'>{producto.descripcion}</p>
                    <p className='text-stone-400'>Producto para {producto.categoria}</p>

                    {producto.mesas?.length > 0
                        ? <p className='font-bold'>Mesas que han pedido este producto.</p>
                        : <p className='font-bold'>Ninguna mesa ha pedido este producto.</p>
                    }
                    <div className='flex gap-2 flex-wrap'>
                        {producto.mesas.map(mesa => (
                            <Link prefetch href={'/mesas/' + mesa.id} key={mesa.id} className='flex flex-col items-center'>
                                <ViewTransition name={`mesa-foto-${mesa.id}`}>
                                    <Image src={mesa.foto || defaultImage} alt={mesa.nombre} width={80} height={80} className='size-20 rounded-full object-cover' />
                                </ViewTransition>
                                <p>{mesa.nombre}</p>
                            </Link>
                        ))}
                    </div>

                </div>

                <div className='flex gap-2'>
                    <UpdateProducto data={producto} />
                    <DeleteProducto data={producto} />
                </div>
            </div >

        </>
    )
}