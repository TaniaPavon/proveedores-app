import { useState, useEffect } from "react";
import type { Proveedor } from "../types";

interface Props {
  crear: (prov: Omit<Proveedor, "id">) => void;
  editar?: Proveedor;
  actualizar?: (id: string, datos: Omit<Proveedor, "id">) => void;
  cancelarEdicion?: () => void;
}

export default function ProveedorForm({ crear, editar, actualizar, cancelarEdicion }: Props): JSX.Element {
  const [form, setForm] = useState({
    nombre: "",
    contacto: "",
    direccion: "",
    telefono: "",
    email: "",
  });

  useEffect(() => {
    if (editar) {
      const { nombre, contacto, direccion, telefono, email } = editar;
      setForm({ nombre, contacto, direccion, telefono, email });
    }
  }, [editar]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(form).some((v) => v.trim() === "")) {
      return;
    }

    if (editar && actualizar) {
      actualizar(editar.id, form);
      cancelarEdicion?.();
    } else {
      crear(form);
    }

    setForm({ nombre: "", contacto: "", direccion: "", telefono: "", email: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow grid grid-cols-2 gap-4">
      {Object.keys(form).map((k) => (
        <input
          key={k}
          type="text"
          name={k}
          placeholder={k}
          className="border rounded p-2"
          value={(form as any)[k]}
          onChange={handleChange}
        />
      ))}
      <div className="col-span-2 flex gap-2">
        <button className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700">
          {editar ? "Actualizar" : "Guardar"}
        </button>
        {editar && (
          <button
            type="button"
            onClick={cancelarEdicion}
            className="bg-gray-400 text-white p-2 rounded-xl hover:bg-gray-500"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
