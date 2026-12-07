"use server";
import prisma from "@/lib/prisma";
import { updateTag } from "next/cache";
import cloudinary from "@/lib/cloudinary";
import path from "node:path";

async function imageUpload(file) {
  try {
    const buffer = Buffer.from(await file.arrayBuffer());

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          invalidate: true,
          asset_folder: "restaurante",
          public_id: path.parse(file.name).name,
          width: 512,
          aspect_ratio: "1.0",
          crop: "fill",
          gravity: "center",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );

      stream.end(buffer);
    });

    return result.secure_url;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function createProducto(prevState, formData) {
  const nombre = formData.get("nombre");
  const categoria = formData.get("categoria");
  const precio = formData.get("precio") ? Number(formData.get("precio")) : null;
  let foto = formData.get("foto"); // Tipo file

  const mesas = formData.getAll("mesas").map((id) => ({ id: +id }));

  try {
    // si tenemos nuevo archivo en el input type=file
    if (foto.size > 0) foto = await imageUpload(foto);
    else foto = null;

    await prisma.producto.create({
      data: {
        nombre,
        categoria,
        precio,
        ...(foto && { foto }),
        mesas: { connect: mesas },
      },
    });

    updateTag("productos");
    return {
      type: "success",
      message: "Producto creado correctamente",
    };
  } catch (error) {
    return {
      type: "error",
      message: "Error al crear el producto",
    };
  }
}

export async function updateProducto(prevState, formData) {
  const id = Number(formData.get("id"));
  const nombre = formData.get("nombre");
  const categoria = formData.get("categoria");
  const precio = formData.get("precio") ? Number(formData.get("precio")) : null;
  let foto = formData.get("foto"); // Tipo file

  const mesas = formData.getAll("mesas").map((id) => ({ id: +id }));

  try {
    // si tenemos nuevo archivo en el input type=file
    if (foto.size > 0) foto = await imageUpload(foto);
    else foto = null;

    await prisma.producto.update({
      where: { id },
      data: {
        nombre,
        categoria,
        precio,
        ...(foto && { foto }),
        mesas: { set: mesas },
      },
    });

    updateTag("productos");
    return {
      type: "success",
      message: "Producto actualizado correctamente",
    };
  } catch (error) {
    return {
      type: "error",
      message: "Error al actualizar el producto",
    };
  }
}

export async function deleteProducto(prevState, formData) {
  const id = Number(formData.get("id"));

  try {
    await prisma.producto.delete({
      where: { id },
    });

    updateTag("productos");
    return {
      type: "success",
      message: "Producto eliminado correctamente",
    };
  } catch (error) {
    return {
      type: "error",
      message: "Error al eliminar el producto",
    };
  }
}
