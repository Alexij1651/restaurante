import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client"
const connectionString = process.env.DATABASE_URL


import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const camareros = [
    { nombre: 'Lucía Pérez', turno: 'Mañana', telefono: '678111111' },
    { nombre: 'Javier Ruiz', turno: 'Tarde', telefono: '678111112' },
    { nombre: 'Marta Gómez', turno: 'Noche', telefono: '678111113' },
];


const mesas = [
    { nombre: 'Mesa 1', descripcion: 'Terraza, 4 comensales', fecha_alta: '2025-01-01T00:00:00.000Z' },
    { nombre: 'Mesa 2', descripcion: 'Salón principal, 2 comensales', fecha_alta: '2025-01-01T00:00:00.000Z' },
    { nombre: 'Mesa 3', descripcion: 'Salón principal, 6 comensales', fecha_alta: '2025-01-01T00:00:00.000Z' },
    { nombre: 'Mesa 4', descripcion: 'Junto a la ventana, 4 comensales', fecha_alta: '2025-01-01T00:00:00.000Z' },
];


const productos = [
    { nombre: 'Salmorejo', categoria: 'Entrantes', precio: 6.5, descripcion: 'Crema fría de tomate con jamón y huevo.' },
    { nombre: 'Croquetas caseras', categoria: 'Entrantes', precio: 8, descripcion: 'Ración de 8 croquetas de jamón ibérico.' },
    { nombre: 'Paella mixta', categoria: 'Principales', precio: 14.9, descripcion: 'Arroz con marisco y pollo (mín. 2 personas).' },
    { nombre: 'Flamenquín', categoria: 'Principales', precio: 12, descripcion: 'Rollo de lomo y jamón empanado con patatas.' },
    { nombre: 'Tarta de queso', categoria: 'Postres', precio: 5.5, descripcion: 'Tarta de queso cremosa al horno.' },
    { nombre: 'Agua mineral', categoria: 'Bebidas', precio: 2, descripcion: 'Botella 50 cl.' },
    { nombre: 'Refresco', categoria: 'Bebidas', precio: 2.8, descripcion: 'Cola, naranja o limón.' },
];



const load = async () => {
    try {
        await prisma.mesa.deleteMany({});
        console.log('Borrados los registros de la tabla mesas');

        await prisma.mesa.createMany({
            data: mesas,
        });
        console.log('Añadidos datos a tabla mesas');

        await prisma.producto.deleteMany({});
        console.log('Borrados los registros de la tabla productos');

        await prisma.producto.createMany({
            data: productos,
        });
        console.log('Añadidos datos a tabla productos');

        await prisma.camarero.deleteMany({});
        console.log('Borrados los registros de la tabla camareros');

        await prisma.camarero.createMany({
            data: camareros,
        });
        console.log('Añadidos datos a tabla camareros');

    } catch (e) {
        console.error(e);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
};

load();