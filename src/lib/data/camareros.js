'use server'
import prisma from '@/lib/prisma'
import { cacheTag } from 'next/cache'



export async function getCamareros() {
    'use cache'
    cacheTag('camareros')

    try {
        const camareros = await prisma.camarero.findMany({
            include: {
                mesas: {
                    include: {
                        productos: true
                    }
                }
            }
        })

        return camareros;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}


export async function getCamarero(id) {
    'use cache'
    cacheTag('camareros', `camarero:${id}`)

    try {
        const camarero = await prisma.camarero.findUnique({
            where: { id: +id },
            include: {
                mesas: {
                    include: {
                        productos: true
                    }
                }
            }
        })

        return camarero;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}


export async function getCamarerosIdNombre() {
    'use cache'

    cacheTag('camareros', 'camareros:id-nombre')

    try {
        const camarero = await prisma.camarero.findMany({
            select: {
                id: true,
                nombre: true
            }
        })

        // console.log(camarero);
        return camarero;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}



export async function getCamarerosSinMesas() {
    'use cache'
    cacheTag('camareros', 'camareros:no-mesas')

    try {
        const camareros = await prisma.camarero.findMany({
            where: {
                mesas: {
                    none: {},
                },
            }
        })

        console.log('CAMAREROS', camareros);
        return camareros;
    } catch (error) {
        // console.log(error);  
        return null;
    }
}


