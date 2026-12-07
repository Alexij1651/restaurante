"use server";
import prisma from "@/lib/prisma";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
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

export async function createCamarero(prevState, formData) {
  const nombre = formData.get("nombre");
  const turno = formData.get("turno");
  const telefono = formData.get("telefono");
  let foto = formData.get("foto"); // Tipo file

  const mesas = formData.getAll("mesas").map((id) => ({ id: +id }));

  try {
    // si tenemos nuevo archivo en el input type=file
    if (foto.size > 0) foto = await imageUpload(foto);
    else foto = null;

    await prisma.camarero.create({
      data: {
        nombre,
        turno,
        telefono,
        ...(foto && { foto }),
        mesas: { connect: mesas },
      },
    });

    updateTag("camareros");
    updateTag("mesas");
    return {
      type: "success",
      message: "Camarero creado correctamente",
    };
  } catch (error) {
    return {
      type: "error",
      message: "Error al crear el camarero",
    };
  }
}

export async function updateCamarero(prevState, formData) {
  const id = Number(formData.get("id"));
  const nombre = formData.get("nombre");
  const turno = formData.get("turno");
  const telefono = formData.get("telefono");
  let foto = formData.get("foto"); // Tipo file

  const mesas = formData.getAll("mesas").map((id) => ({ id: +id }));

  try {
    // si tenemos nuevo archivo en el input type=file
    if (foto.size > 0) foto = await imageUpload(foto);
    else foto = null;

    await prisma.camarero.update({
      where: { id },
      data: {
        nombre,
        turno,
        ...(foto && { foto }),
        telefono,
        mesas: { set: mesas },
      },
    });
    updateTag("camareros");
    updateTag("mesas");
    return {
      type: "success",
      message: "Camarero modificada correctamente",
    };
  } catch (error) {
    return {
      type: "error",
      message: "Error al modificar el camarero",
    };
  }
}

export async function deleteCamarero(prevState, formData) {
  const id = Number(formData.get("id"));

  try {
    await prisma.camarero.delete({
      where: { id },
    });
    updateTag("camareros");
    updateTag("mesas");
    // return {
    //   type: "success",
    //   message: "Camarero eliminado correctamente"
    // }
  } catch (error) {
    console.log(error);
    return {
      type: "error",
      message: "Error al eliminar el camarero",
    };
  }

  redirect("/camareros");
}
