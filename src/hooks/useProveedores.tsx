import { useState, useEffect } from "react";
import type { Proveedor } from "../types";
import { v4 as uuid } from "uuid";
import { toast } from "react-hot-toast";

export const useProveedores = () => {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("proveedores");
    if (data) setProveedores(JSON.parse(data));
  }, []);

  const guardar = (lista: Proveedor[]) => {
    setProveedores(lista);
    localStorage.setItem("proveedores", JSON.stringify(lista));
  };

  const crear = (prov: Omit<Proveedor, "id">) => {
    const nuevo: Proveedor = { id: uuid(), ...prov };
    guardar([...proveedores, nuevo]);
    toast.success("Proveedor creado");
  };

  const eliminar = (id: string) => {
    guardar(proveedores.filter((p) => p.id !== id));
    toast.success("Proveedor eliminado");
  };

  const actualizar = (id: string, datos: Omit<Proveedor, "id">) => {
    guardar(proveedores.map((p) => (p.id === id ? { id, ...datos } : p)));
    toast.success("Proveedor actualizado");
  };

  return { proveedores, crear, eliminar, actualizar };
};
