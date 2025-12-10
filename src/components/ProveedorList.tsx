import type { Proveedor } from "../types";

interface Props {
  proveedores: Proveedor[];
  eliminar: (id: string) => void;
  setEditar: (prov: Proveedor) => void;
}

export default function ProveedorList({ proveedores, eliminar, setEditar }: Props): JSX.Element {
  return (
    <div className="bg-white p-4 rounded-xl shadow mt-4">
      <h2 className="text-xl font-bold mb-3">Lista de Proveedores</h2>
      <table className="w-full border mt-2">
        <thead>
          <tr className="bg-gray-200">
            <th>Nombre</th>
            <th>Contacto</th>
            <th>Dirección</th>
            <th>Teléfono</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {proveedores.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.contacto}</td>
              <td>{p.direccion}</td>
              <td>{p.telefono}</td>
              <td>{p.email}</td>
              <td className="flex gap-2">
                <button
                  onClick={() => setEditar(p)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminar(p.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
