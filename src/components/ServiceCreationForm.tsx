import React from 'react';

interface ServiceCreationFormProps {
  serviceData: {
    centroCosto: string;
    jefe: string;
    nombreServicio: string;
    agregarSubservicios: boolean;
  };
  onContinue: () => void;
  onBack: () => void;
}

export default function ServiceCreationForm({ serviceData, onContinue, onBack }: ServiceCreationFormProps) {
  const [formData, setFormData] = React.useState(serviceData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onContinue(formData);
  };

  const handleContinueClick = () => {
    onContinue(formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-3xl mx-auto">
        {/* Título / sección */}
        <div className="flex items-center justify-center mb-8">
          <div className="text-center">
            <div className="text-sm font-semibold uppercase tracking-wide text-gray-700">Gestión del Servicio</div>
            <div className="h-0.5 bg-gray-300 w-48 mx-auto mt-2"></div>
          </div>
        </div>

        {/* Card con el formulario */}
        <div className="bg-white shadow-lg p-8 rounded-xl border border-gray-100">
          <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-y-6 gap-x-8 items-center">

            <label className="col-span-1 text-sm font-medium text-gray-700">Centro de Costo * (Selector)</label>
            <div className="col-span-2">
              <select 
                value={formData.centroCosto}
                onChange={(e) => setFormData(prev => ({ ...prev, centroCosto: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:border-gray-400"
              >
                <option>Urgencias</option>
                <option>Consulta Externa</option>
                <option>Laboratorio</option>
              </select>
            </div>

            <label className="col-span-1 text-sm font-medium text-gray-700">Jefe a simular</label>
            <div className="col-span-2">
              <select 
                value={formData.jefe}
                onChange={(e) => setFormData(prev => ({ ...prev, jefe: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:border-gray-400"
              >
                <option>Carlos</option>
                <option>Ana</option>
                <option>María</option>
              </select>
            </div>

            <label className="col-span-1 text-sm font-medium text-gray-700">Nombre de servicio*</label>
            <div className="col-span-2">
              <input 
                type="text" 
                value={formData.nombreServicio}
                onChange={(e) => setFormData(prev => ({ ...prev, nombreServicio: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400" 
              />
            </div>

            <label className="col-span-1 text-sm font-medium text-gray-700">¿Desea agregar sub servicios?</label>
            <div className="col-span-2 flex items-center space-x-8">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input 
                  type="radio" 
                  name="subserv" 
                  checked={formData.agregarSubservicios}
                  onChange={() => setFormData(prev => ({ ...prev, agregarSubservicios: true }))}
                  className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300" 
                />
                <span className="text-sm font-medium text-gray-700">SI</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input 
                  type="radio" 
                  name="subserv" 
                  checked={!formData.agregarSubservicios}
                  onChange={() => setFormData(prev => ({ ...prev, agregarSubservicios: false }))}
                  className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300" 
                />
                <span className="text-sm font-medium text-gray-700">NO</span>
              </label>
            </div>

          </form>

          {/* Botones de navegación */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
            <button 
              onClick={onBack}
              className="bg-gray-100 text-gray-700 font-medium px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors duration-200 border border-gray-200"
            >
              Atrás
            </button>
            <button 
              type="button"
              onClick={handleContinueClick}
              className="bg-blue-500 text-white font-medium px-8 py-3 rounded-lg hover:bg-blue-600 transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              Continuar
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}