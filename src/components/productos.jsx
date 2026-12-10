"use client";

import {Form,Button,CreateIcon,DeleteIcon,Modal,UpdateIcon,ViewIcon,Prefetch} from "@/components/simpleui";
import {createProducto,deleteProducto,updateProducto} from "@/lib/actions/productos";
import Image from "next/image";
import { defaultImage } from "@/lib/constants";
import { ViewTransition } from "react";

const fields = (data) => [
  {
    name: "foto",
    label: "Foto",
    component: "InputImage",
    width: 240,
    height: 240,
    className: "self-end",
  },
  {
    name: "id",
    component: "InputHidden",
    value: data?.id,
  },
  {
    name: "nombre",
    label: "Nombre",
    component: "InputText",
  },
  {
    name: "categoria",
    label: "Categoría",
    component: "InputText",
  },
  {
    name: "precio",
    label: "Precio (€)",
    component: "InputNumber",
    step: "0.01",
    min: 0,
  },
  {
    name: "mesas",
    label: "Mesas",
    component: "InputGroup",
    multiple: true,
    options:
      data?.mesasIdNombre?.map(({ id, nombre }) => [
        nombre,
        id,
        data?.mesas?.find((m) => m.id == id),
      ]) ?? [],
  },
];

const FormProducto = ({ data = {}, action, disabled }) => {
  const submit = () => {
    switch (action) {
      case createProducto:
        return {
          color: "green",
          component: "Submit",
          labels: ["Registrar producto", "Registrando producto ..."],
        };

      case updateProducto:
        return {
          color: "amber",
          component: "Submit",
          labels: ["Modificar producto", "Modificando producto ..."],
        };

      case deleteProducto:
        return {
          color: "red",
          component: "Submit",
          labels: ["Eliminar producto", "Eliminando producto ..."],
        };
      default:
        return null;
    }
  };

  const submitField = submit();

  return (
    <Form
      data={data}
      action={action}
      disabled={disabled}
      fields={[...fields(data), ...(submitField ? [submitField] : [])]}
    />
  );
};

const CreateButton = () => (
  <Button color="green">
    <CreateIcon className={"size-4 md:size-6"} />
  </Button>
);

const UpdateButton = () => (
  <Button color="amber">
    <UpdateIcon className={"size-4 md:size-6"} />
  </Button>
);

const DeleteButton = () => (
  <Button color="red">
    <DeleteIcon className={"size-4 md:size-6"} />
  </Button>
);

const ViewButton = () => (
  <Button color="current">
    <ViewIcon className={"size-4 md:size-6"} />
  </Button>
);

export const CreateProducto = ({ data = {} }) => (
  <Modal trigger={<CreateButton />} className="my-1">
    <h2 className="text-xl font-bold mb-4 text-green-400">Nueva Producto</h2>

    <FormProducto data={data} action={createProducto} />
  </Modal>
);

export const UpdateProducto = ({ data = {} }) => (
  <Modal trigger={<UpdateButton />}>
    <h2 className="text-xl font-bold mb-4 text-amber-600 dark:text-amber-400">
      Modificar Producto
    </h2>

    <FormProducto data={data} action={updateProducto} />
  </Modal>
);

export const DeleteProducto = ({ data = {} }) => (
  <Modal trigger={<DeleteButton />}>
    <h2 className="text-xl font-bold mb-4 text-red-400">Eliminar Producto</h2>

    <FormProducto data={data} action={deleteProducto} disabled />
  </Modal>
);

export const ViewProducto = ({ data = {} }) => (
  <Modal trigger={<ViewButton />}>
    <h2 className="text-xl font-bold mb-4 text-amber-700 dark:text-amber-400">
      Información de la Producto
    </h2>

    <FormProducto
      data={data}
      action={async () => ({ type: "success" })}
      disabled
    />
  </Modal>
);

export const CardProducto = ({ prefix, data, actions }) => (
  <div className="p-4 flex flex-col gap-2 bg-stone-50 dark:bg-stone-800 border border-stone-100 dark:border-stone-600 rounded-md shadow-md shadow-current/20">
    <Prefetch href={prefix && `${prefix}/${data.id}`}>
      <div className="grid grid-cols-[80px_auto] gap-2">
        <ViewTransition name={`producto-foto-${data.id}`}>
          <Image
            src={data.foto || defaultImage}
            alt={data.nombre || "producto"}
            width={80}
            height={80}
            className="object-cover rounded-md shadow-sm"
          />
        </ViewTransition>
        <div className="font-semibold ">{data.nombre}</div>

        <div className="text-sm text-stone-500 dark:text-stone-300">
          {data.descripcion}
        </div>

        <div className="mt-2 xl:mt-0">
          {data.categoria}
          {data.precio != null && ` · ${Number(data.precio).toFixed(2)} €`}
        </div>
      </div>
    </Prefetch>

    {actions && (
      <div className="flex gap-1 self-end" onClick={(e) => e.stopPropagation()}>
        {actions.map((Action, index) => (
          <Action key={index} data={data} />
        ))}
      </div>
    )}
  </div>
);

export const Card2Producto = ({ prefix, data, actions }) => (
  <div className="p-4 xl:p-2 flex flex-col xl:items-center xl:flex-row gap-2 bg-stone-50 dark:bg-stone-800 border border-stone-100 dark:border-stone-600 not-xl:rounded-md not-xl:shadow-md not-xl:shadow-current/20 xl:bg-inherit xl:dark:bg-inherit">
    <Prefetch href={prefix && `${prefix}/${data.id}`}>
      <div className={`place-self-stretch p-2 xl:p-0 xl:grid xl:grid-cols-[2fr_3fr_1fr] xl:border-none xl:rounded-none xl:items-center xl:gap-4`}>
        <div className="grid grid-cols-[80px_1fr] gap-2">  
        <ViewTransition name={`mesa-foto-${data.id}`}>
            <Image src={data.foto || defaultImage} alt={data.nombre || 'mesa'} width={80} height={80} className="object-cover rounded-md shadow-sm xl:size-10" />
          </ViewTransition>
        </div>
        
        <div className="font-semibold ">{data.nombre}</div>

        <div className="text-sm text-stone-500 dark:text-stone-300">
          {data.descripcion}
        </div>

        <div className="mt-2 xl:mt-0">
          {data.categoria}
          {data.precio != null && ` · ${Number(data.precio).toFixed(2)} €`}
        </div>
      </div>
    </Prefetch>

    {actions && (
      <div
        className="flex gap-1 justify-end"
        onClick={(e) => e.stopPropagation()}
      >
        {actions.map((Action, index) => (
          <Action key={index} data={data} />
        ))}
      </div>
    )}
  </div>
);
