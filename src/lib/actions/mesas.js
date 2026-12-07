'use server'
import prisma from '@/lib/prisma' 
import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

import cloudinary from '@/lib/cloudinary'
import path from 'node:path'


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
        }
      );

      stream.end(buffer);
    });

    return result.secure_url;
  } catch (error) {
    console.error(error);
    return null;
  }
}


export async function createMesa(prevState, formData) {
  const nombre = formData.get('nombre')
  const descripcion = formData.get('descripcion')
  const fecha_alta = formData.get('fecha_alta') ? formData.get('fecha_alta') + "T00:00:00.000Z" : new Date()
  const camareroId = Number(formData.get('camareroId')) || null
  let foto = formData.get('foto')     // Tipo file

  const productos = formData.getAll('productos').map(id => ({ id: +id }))

  try {
    // si tenemos nuevo archivo en el input type=file
    if (foto.size > 0)
      foto = await imageUpload(foto)
    else
      foto = null


    await prisma.mesa.create({
      data: {
        nombre,
        descripcion,
        fecha_alta,
        ...(foto && { foto }),
        camareroId,
        productos: { connect: productos },
      },
    })

    updateTag('mesas')
    updateTag('camareros')
    updateTag('productos')

    return {
      type: "success",
      message: "Mesa registrada correctamente"
    }

  } catch (error) {
    return {
      type: "error",
      message: "Error al registrar la mesa" + error
    }
  }
}




export async function updateMesa(prevState, formData) {
  const id = Number(formData.get('id'))
  const nombre = formData.get('nombre')
  const descripcion = formData.get('descripcion')
  const fecha_alta = formData.get('fecha_alta') ? formData.get('fecha_alta') + "T00:00:00.000Z" : new Date()
  const camareroId = Number(formData.get('camareroId')) || null
  let foto = formData.get('foto')  // Tipo file

  const productos = formData.getAll('productos').map(id => ({ id: +id }))


  try {
    // si tenemos nuevo archivo en el input type=file
    if (foto.size > 0)
      foto = await imageUpload(foto)
    else
      foto = null


    await prisma.mesa.update({
      where: { id },
      data: {
        nombre,
        descripcion,
        fecha_alta,
        ...(foto && { foto }),
        camareroId,
        productos: { set: productos }
      },
    })

    updateTag('mesas')
    updateTag('camareros')
    updateTag('productos')

    return {
      type: "success",
      message: "Mesa actualizada correctamente"
    }

  } catch (error) {
    return {
      type: "error",
      message: "Error al actualizar la mesa"
    }
  }
}




export async function deleteMesa(prevState, formData) {
  const id = Number(formData.get('id'))

  try {
    await prisma.mesa.delete({
      where: { id },
    })
    updateTag('mesas')
    updateTag('camareros')
    updateTag('productos')


  } catch (error) {
    return {
      type: "error",
      message: "Error al actualizar la mesa"
    }
  }

  redirect('/mesas')
}

