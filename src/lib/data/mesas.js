'use server'
import prisma from '@/lib/prisma'
import { cacheTag } from 'next/cache'






export async function getMesas() {
    'use cache'
    cacheTag('mesas')


    try {
        const mesas = await prisma.mesa.findMany({
            include: {
                camarero: true,
                productos: true
            }
        })

        return mesas
    } catch (error) {
        // console.log(error);  
        return null;
    }
}



export async function getMesa(id) {
    'use cache'
    cacheTag('mesas', `mesa:${id}`)

    try {
        const mesa = await prisma.mesa.findUnique({
            where: { id: +id },
            include: {
                productos: true,
                camarero: true
            }
        })

        console.log('MESA', mesa);
        return mesa;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}


export async function getMesasIdNombre() {
    'use cache'
    cacheTag('mesas', 'mesas:id-nombre')

    try {
        const mesa = await prisma.mesa.findMany({
            select: {
                id: true,
                nombre: true
            }
        })

        // console.log(mesa);
        return mesa;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}



export async function getMesasSinProductor() {
    'use cache'
    cacheTag('mesas', 'mesas:sin-productor')

    try {
        const mesas = await prisma.mesa.findMany({
            where: {
                productos: {
                    none: {},
                },
            }
        })

        // console.log(mesa);
        return mesas;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}



export async function getMesasSinCamarero() {
    'use cache'
    cacheTag('mesas', 'sin-camarero')

    try {
        const mesas = await prisma.mesa.findMany({
            where: {
                camareroId: null,
            }
        })

        // console.log(mesa);
        return mesas;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}
