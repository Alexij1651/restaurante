'use client'   // <---- IMPORTANTE

import { Form, Button, CreateIcon, DeleteIcon, Modal, UpdateIcon, ViewIcon, Prefetch } from "@/components/simpleui";
import { createMesa, deleteMesa, updateMesa } from "@/lib/actions/mesas";
import Image from 'next/image';
import { defaultImage } from '@/lib/constants';
import { ViewTransition } from "react";
// import { ViewTransition } from "react";



const fields = (data) => [
    {
        name: "foto",
        label: "Foto",
        component: "InputImage",
        width: 240,
        height: 240,
        className: "self-end"
    },
    {
        name: "nombre",
        label: "Nombre",
        component: "InputText"
    },
    {
        name: "descripcion",
        label: "Descripción",
        component: "InputText",
    },
    {
        name: "fecha_alta",
        label: "Fecha de alta",
        component: "InputDate",
        // value: data.fecha_alta?.toISOString().split('T')[0] ?? new Date().toISOString().split('T')[0]
    },
    {
        name: "camareroId",
        label: "Camarero",
        component: "InputSelect",
        options: data?.camarerosIdNombre?.map(({ id, nombre }) => ([nombre, id, (data.camarero?.id ?? data.camareroId) == id])) ?? []
    },
    {
        name: "productos",
        label: "Productos",
        component: "InputGroup",
        multiple: true,
        options: data?.productosIdNombre?.map(({ id, nombre }) => ([nombre, id, data?.productos?.find(v => v.id == id)])) ?? []
    }
]



const FormMesa = ({ data = {}, action, disabled }) => {

    const submit = () => {
        switch (action) {
            case createMesa: return {
                color: "green",
                component: "Submit",
                labels: ["Registrar mesa", "Registrando mesa ..."],
            }

            case updateMesa: return {
                color: "amber",
                component: "Submit",
                labels: ["Modificar mesa", "Modificando mesa ..."],
            }

            case deleteMesa: return {
                color: "red",
                component: "Submit",
                labels: ["Eliminar mesa", "Eliminando mesa ..."]
            }
            default:
                return null
        }
    }

    const submitField = submit();

    return (
        <Form
            data={data}
            action={action}
            disabled={disabled}
            fields={[
                ...fields(data),
                ...(submitField ? [submitField] : [])
            ]}
        />
    )
}


const CreateButton = () => (
    <Button color="green">
        <CreateIcon className={"size-4 md:size-6"} />
    </Button>
)


const UpdateButton = () => (
    <Button color="amber">
        <UpdateIcon className={"size-4 md:size-6"} />
    </Button>
)

const DeleteButton = () => (
    <Button color="red">
        <DeleteIcon className={"size-4 md:size-6"} />
    </Button>
)


const ViewButton = () => (
    <Button color="current">
        <ViewIcon className={"size-4 md:size-6"} />
    </Button>
)



export const CreateMesa = ({ data = {} }) => (
    <Modal trigger={<CreateButton />} className="my-1">
        <h2 className="text-xl font-bold mb-4 text-green-400">Nueva Mesa</h2>

        <FormMesa data={data} action={createMesa} />
    </Modal>
)


export const UpdateMesa = ({ data = {} }) => (
    <Modal trigger={<UpdateButton />}>
        <h2 className="text-xl font-bold mb-4 text-amber-600 dark:text-amber-400">Modificar Mesa</h2>

        <FormMesa data={data} action={updateMesa} />
    </Modal>
)




export const DeleteMesa = ({ data = {} }) => (
    <Modal trigger={<DeleteButton />}>
        <h2 className="text-xl font-bold mb-4 text-red-400">Eliminar Mesa</h2>

        <FormMesa data={data} action={deleteMesa} disabled />
    </Modal>
)


export const ViewMesa = ({ data = {} }) => (
    <Modal trigger={<ViewButton />}>
        <h2 className="text-xl font-bold mb-4 text-amber-700 dark:text-amber-400">Información de la Mesa</h2>

        <FormMesa data={data} action={async () => ({ type: "success" })} disabled />
    </Modal>
)




export const CardMesa = ({ prefix, data, actions }) => (
    <div className="p-4 xl:p-2 flex flex-col xl:items-center xl:flex-row gap-2 bg-stone-50 dark:bg-stone-800 border border-stone-100 dark:border-stone-600 not-xl:rounded-md not-xl:shadow-md not-xl:shadow-current/20 xl:bg-inherit xl:dark:bg-inherit">


        <Prefetch href={prefix && `${prefix}/${data.id}`}>
            <div className="grid grid-cols-[80px_auto] gap-2">
                <ViewTransition name={`mesa-foto-${data.id}`}>
                    <Image src={data.foto || defaultImage} alt={data.nombre || 'mesa'} width={80} height={80} className="object-cover rounded-md shadow-sm" />
                </ViewTransition>

                <div>
                    <div className="font-semibold ">{data.nombre}</div>

                    <div className="text-sm text-stone-500 dark:text-stone-300">{data.descripcion}</div>

                    <div className="mt-2 xl:mt-0">{data.fecha_alta}</div>

                </div>
            </div>
        </Prefetch>

        {actions &&
            <div className="flex gap-1 self-end"
                onClick={e => e.stopPropagation()}
            >
                {actions.map((Action, index) =>
                    <Action key={index} data={data} />
                )}
            </div>
        }
    </div >
)



export const Card2Mesa = ({ prefix, data, actions }) => (

    <div className="p-4 xl:p-2 flex flex-col xl:items-center xl:flex xl:flex-row xl:justify-between bg-stone-50 dark:bg-stone-800 border border-stone-100 dark:border-stone-600 not-xl:rounded-md not-xl:shadow-md not-xl:shadow-current/20 xl:bg-inherit xl:dark:bg-inherit">

        <Prefetch href={prefix && `${prefix}/${data.id}`}>
            <div className="grid grid-cols-[80px_1fr] gap-2">
                <ViewTransition name={`mesa-foto-${data.id}`}>
                    <Image src={data.foto || defaultImage} alt={data.nombre || 'mesa'} width={80} height={80} className="object-cover rounded-md shadow-sm xl:size-10" />
                </ViewTransition>

                <div className="flex flex-col gap-2 items-start xl:items-center xl:grid xl:grid-cols-[1fr_4fr_1fr] ">
                    <div className="font-semibold ">{data.nombre}</div>

                    <div className="text-sm text-stone-500 dark:text-stone-300">{data.descripcion}</div>

                    <div className="text-center">{data.fecha_alta}</div>
                </div>
            </div>
        </Prefetch>


        {actions &&
            <div className="flex gap-1 justify-end"
                onClick={e => e.stopPropagation()}
            >
                {actions.map((Action, index) =>
                    <Action key={index} data={data} />
                )}
            </div>
        }
    </div>
)