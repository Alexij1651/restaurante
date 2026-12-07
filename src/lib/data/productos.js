'use server'
import prisma from '@/lib/prisma'
import { cacheTag } from 'next/cache'





export async function getProductos() {
    'use cache'
    cacheTag('productos')

    try {
        const productos = await prisma.producto.findMany({
            include: {
                mesas: true
            }
        })
        return productos;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}


export async function getProducto(id) {
    'use cache'
    cacheTag('productos', `producto:${id}`)

    try {
        const producto = await prisma.producto.findUnique({
            where: { id: +id },
            include: {
                mesas: true
            }
        })

        //console.log(producto);
        return producto;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}



export async function getProductosIdNombre() {
    'use cache'
    cacheTag('productos', 'productos:id-nombre')

    try {
        const producto = await prisma.producto.findMany({
            select: {
                id: true,
                nombre: true
            }
        })

        // console.log(producto);
        return producto;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}


export async function getProductosSinAdministrar() {
    'use cache'
    cacheTag('productos', 'sin-administar')

    try {
        const productos = await prisma.producto.findMany({
            where: {
                mesas: {
                    none: {},
                },
            }
        })

        // console.log(productos);
        return productos;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}
