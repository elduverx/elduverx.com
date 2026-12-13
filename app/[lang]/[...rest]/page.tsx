import { notFound } from "next/navigation";

/** Cualquier ruta que no exista cae aquí y se muestra con el 404 de la web. */
export default function CatchAll() {
  notFound();
}
