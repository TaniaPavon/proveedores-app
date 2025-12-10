import { useState } from "react";
import type { Proveedor } from "./types";
import { useProveedores } from "./hooks/useProveedores";
import ProveedorForm from "./components/ProveedorForm";
import ProveedorList from "./components/ProveedorList";
import { Toaster } from "react-hot-toast";

export default function App(): JSX.Element {
  const { proveedores, crear, eliminar, actualizar } = useProveedores();
  const [editar, setEditar] = useState<Proveedor | null>(null);

  const cancelarEdicion = () => setEditar(null);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-6">App de Proveedores</h1>

      <ProveedorForm
        crear={crear}
        editar={editar || undefined}
        actualizar={actualizar}
        cancelarEdicion={cancelarEdicion}
      />

      <ProveedorList
        proveedores={proveedores}
        eliminar={eliminar}
        setEditar={setEditar}
      />

      <Toaster position="top-right" />
    </div>
  );
}
