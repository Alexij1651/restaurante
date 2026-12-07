import { Suspense } from 'react'
import { CardProducto, Card2Producto, CreateProducto, DeleteProducto, UpdateProducto, ViewProducto } from '@/components/productos'
import { getMesasIdNombre } from '@/lib/data/mesas'
import { getProductos, getProductosSinAdministrar } from '@/lib/data/productos'
import { List, List2, Table, Spinner } from '@/components/simpleui'
import Link from 'next/link'


export default function Page() {
    return (
        <div className='container mx-auto px-4 py-10 flex flex-col'>

            <h1 className='px-4 pb-2 text-4xl text-amber-700 dark:text-amber-400 font-bold mb-8 border-b-4 border-amber-200 dark:border-stone-700'>PRODUCTOS</h1>

            <Suspense fallback={<Spinner />}>
                <Content />
            </Suspense>

            <h2 className='mt-10 text-2xl text-amber-700 dark:text-amber-400 font-bold'>PRODUCTOS SIN ADMINISTRAR</h2>

            <Suspense fallback={<Spinner />}>
                <SinAdministrar />
            </Suspense>


        </div>
    )
}


const Content = async () => {
    const [productos, mesasIdNombre] = await Promise.all([
        getProductos(),
        getMesasIdNombre()
    ])

    const data = productos.map(v => ({ ...v, mesasIdNombre }))

    return (
        <List2
            prefix="/productos"
            card={Card2Producto}
            data={data}
            columns={[
                { name: "nombre", label: "Nombre" },
                { name: "descripcion", label: "Descripción" },
                { name: "categoria", label: "Categoría" },
            ]}
            actions={[
                ViewProducto,
                UpdateProducto,
                DeleteProducto
            ]}
            sort="nombre"
        >
            <div className="flex justify-between">
                <h2 className="text-2xl text-center inline"></h2>
                <CreateProducto data={{ mesasIdNombre: mesasIdNombre }} />
            </div>
        </List2>
    )
}



const SinAdministrar = async () => {
    const productos = await getProductosSinAdministrar()
    return (
        <div className='text-xl'>
            {productos?.length > 0 ? (
                <ul className='list-disc list-inside'>
                    {productos.map((producto) => (
                        <li key={producto.id}>
                            <Link prefetch href={"/productos/" + producto.id} className='text-amber-700 dark:text-amber-400 hover:underline hover:underline-offset-4'>
                                {producto.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay productos sin administrar.</p>
            )}
        </div>
    )
}