'use client'   // <---- IMPORTANTE

import { Form, Button, CreateIcon, DeleteIcon, Modal, UpdateIcon, ViewIcon, Prefetch } from "@/components/simpleui";
import { createCamarero, deleteCamarero, updateCamarero } from "@/lib/actions/camareros";

import Image from 'next/image';
import { defaultImage } from '@/lib/constants';
import {ViewTransition } from "react"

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
        name: "turno",
        label: "Turno",
        component: "InputText"
    },

    {
        name: "telefono",
        label: "Telefono",
        component: "InputText"
    },
    {
        name: "mesas",
        label: "Mesas",
        component: "InputGroup",
        multiple: true,
        options: data?.mesasIdNombre?.map(({ id, nombre }) => ([nombre, id, data?.mesas?.find(m => m.id == id)])) ?? []
    }
]


const FormCamarero = ({ data = {}, action, disabled }) => {

    const submit = () => {
        switch (action) {
            case createCamarero: return {
                color: "green",
                component: "Submit",
                labels: ["Registrar camarero", "Registrando camarero ..."],
            }

            case updateCamarero: return {
                color: "amber",
                component: "Submit",
                labels: ["Modificar camarero", "Modificando camarero ..."],
            }

            case deleteCamarero: return {
                color: "red",
                component: "Submit",
                labels: ["Eliminar camarero", "Eliminando camarero ..."]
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



export const CreateCamarero = ({ data = {} }) => (
    <Modal trigger={<CreateButton />} className="my-1">
        <h2 className="text-xl font-bold mb-4 text-green-400">Registrar Camarero</h2>

        <FormCamarero data={data} action={createCamarero} />
    </Modal>
)


export const UpdateCamarero = ({ data = {} }) => (
    <Modal trigger={<UpdateButton />}>
        <h2 className="text-xl font-bold mb-4 text-amber-600 dark:text-amber-400">Modificar Camarero</h2>

        <FormCamarero data={data} action={updateCamarero} />
    </Modal>
)




export const DeleteCamarero = ({ data = {} }) => (
    <Modal trigger={<DeleteButton />}>
        <h2 className="text-xl font-bold mb-4 text-red-400">Eliminar Camarero</h2>

        <FormCamarero data={data} action={deleteCamarero} disabled />
    </Modal>
)


export const ViewCamarero = ({ data = {} }) => (
    <Modal trigger={<ViewButton />}>
        <h2 className="text-xl font-bold mb-4 text-amber-700 dark:text-amber-400">Información del Camarero</h2>
        <FormCamarero data={data} action={async () => ({ type: "success" })} disabled />
    </Modal>
)



export const CardCamarero = ({ prefix, data, actions }) => (
    <div className="p-4 flex flex-col gap-2 bg-stone-50 dark:bg-stone-800 border border-stone-100 dark:border-stone-600 rounded-md shadow-md shadow-current/20">

        <Prefetch href={prefix && `${prefix}/${data.id}`}>
            <div className="grid grid-cols-[80px_1fr] gap-2">
                <ViewTransition name={`camarero-foto-${data.id}`}>
                    <Image src={data.foto || defaultImage} alt={data.nombre || 'camarero'} width={80} height={80} className="object-cover rounded-md shadow-sm" />
                </ViewTransition>

                <div>
                    <div className="font-semibold">{data.nombre}</div>
                    <div className="text-sm text-stone-500 dark:text-stone-300">{data.turno}</div>
                    <div className="mt-2 xl:mt-0">{data.telefono}</div>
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
    </div>
)