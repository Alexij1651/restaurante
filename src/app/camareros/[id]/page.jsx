import Link from "next/link"
import { ArrowLeft, UserRound } from "lucide-react"
import { notFound } from "next/navigation"
import { Suspense, ViewTransition } from "react"
import Image from 'next/image'

import { getMesasIdNombre } from "@/lib/data/mesas"
import { getCamarero, getCamarerosIdNombre } from "@/lib/data/camareros"
import { DeleteCamarero, UpdateCamarero } from "@/components/camareros"

import { BackLink } from "@/components/simpleui"
import { Spinner } from "@/components/simpleui"
import { defaultImage } from '@/lib/constants'





export async function generateStaticParams() {
    const camareros = await getCamarerosIdNombre()
    if (!camareros) return []

    return camareros.map((camarero) => ({
        id: String(camarero.id),
    }))
}



export default function Page({ params }) {

    return (
        <div className='container mx-auto px-4 py-10'>

            <h1 className='px-4 pb-2 mb-8 border-b-4 border-amber-200 dark:border-stone-700 text-4xl text-amber-700 dark:text-amber-400 font-bold'>INFORMACIÓN DE CAMARERO</h1>


            <Suspense fallback={<Spinner />}>
                <Content params={params} />
            </Suspense>
        </div>
    )
}






const Content = async ({ params }) => {
    'use cache'
    const { id } = await params

    const [camarero, mesasIdNombre] = await Promise.all([
        getCamarero(id),
        getMesasIdNombre()
    ])

    if (!camarero) notFound()

    camarero.mesasIdNombre = mesasIdNombre



    return (
        <>
            <BackLink className="mb-2 self-start size-10 grid place-content-center rounded-full border border-amber-500 text-amber-700 bg-amber-200 hover:bg-amber-500 hover:text-white hover:cursor-pointer" >
                <ArrowLeft />
            </BackLink>

            <div className='flex justify-between mt-10'>

                <div className="flex flex-col gap-4 text-xl">
                    <p className='text-3xl flex items-center gap-2'>
                        <UserRound className="size-10 shrink-0" />{camarero.nombre}
                    </p>
                    <p className='text-stone-400'>{camarero.turno}</p>
                    <p className='text-stone-400'>{camarero.telefono}</p>

                    {camarero.mesas?.length > 0
                        ? <p className='font-bold'>Mesas atendidas por este camarero.</p>
                        : <p className='font-bold'>Este camarero no tiene mesas asignadas.</p>
                    }
                    <div className='flex gap-2 flex-wrap'>
                        {camarero.mesas.map(mesa => (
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
                    <UpdateCamarero data={camarero} />
                    <DeleteCamarero data={camarero} />
                </div>
            </div >

        </>
    )
}




