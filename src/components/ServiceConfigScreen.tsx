import React, { useState } from "react";
import { Search, Calendar, FileText } from "lucide-react";

interface Employee {
  id: number;
  nombre: string;
  cargo: string;
  fechasAusencias: number;
  disponible: boolean;
}

interface ServiceConfigScreenProps {
  serviceData: {
    centroCosto: string;
    jefe: string;
    nombreServicio: string;
    agregarSubservicios: boolean;
  };
  onBack: () => void;
  onContinue: () => void;
}

export default function ServiceConfigScreen({ serviceData, onBack, onContinue }: ServiceConfigScreenProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [serviceConfig, setServiceConfig] = useState({
    nombre: serviceData.nombreServicio,
    fechaInicio: "",
    periodos: "",
    modeloDemanda: "",
    descripcion: "",
    rotacion: "",
    personalAsignado: [] as Employee[]
  });

  const [employees] = useState<Employee[]>([
    { id: 1, nombre: "Dr. Carlos Mendoza", cargo: "Médico General", fechasAusencias: 5, disponible: true },
    { id: 2, nombre: "Enf. Ana García", cargo: "Enfermera", fechasAusencias: 0, disponible: true },
    { id: 3, nombre: "Aux. María López", cargo: "Auxiliar", fechasAusencias: 2, disponible: false },
    { id: 4, nombre: "Dr. Luis Pérez", cargo: "Médico Especialista", fechasAusencias: 1, disponible: true },
    { id: 5, nombre: "Enf. Carmen Ruiz", cargo: "Enfermera", fechasAusencias: 0, disponible: true },
    { id: 6, nombre: "Aux. Pedro Sánchez", cargo: "Auxiliar", fechasAusencias: 3, disponible: true },
    { id: 7, nombre: "Dr. Elena Vargas", cargo: "Médico General", fechasAusencias: 2, disponible: true },
    { id: 8, nombre: "Enf. Roberto Silva", cargo: "Enfermera", fechasAusencias: 1, disponible: true },
  ]);

  const filteredEmployees = employees.filter(emp => 
    emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.cargo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveConfiguration = () => {
    onContinue();
  };

  // Preseleccionar todo el personal disponible al cargar
  React.useEffect(() => {
    const availableEmployees = employees.filter(emp => emp.disponible);
    setServiceConfig(prev => ({
      ...prev,
      personalAsignado: availableEmployees
    }));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header con título */}
        <div className="flex items-center justify-center mb-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <FileText className="w-6 h-6 text-blue-500" />
              <span className="text-xl font-semibold text-gray-800">
                Configurar servicio: {serviceData.centroCosto}
              </span>
              <FileText className="w-6 h-6 text-blue-500" />
            </div>
            <div className="h-0.5 bg-gray-300 w-80 mx-auto"></div>
          </div>
        </div>

        {/* Formulario de configuración */}
        <div className="bg-white shadow-lg rounded-xl border border-gray-100">
          <div className="p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del servicio*
                </label>
                <input 
                  type="text" 
                  value={serviceConfig.nombre}
                  onChange={(e) => setServiceConfig(prev => ({ ...prev, nombre: e.target.value }))}
                  placeholder="Ingrese el nombre del servicio"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha inicio*
                  </label>
                  <div className="relative">
                    <input 
                      type="date"
                      value={serviceConfig.fechaInicio}
                      onChange={(e) => setServiceConfig(prev => ({ ...prev, fechaInicio: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400" 
                    />
                    <Calendar className="absolute right-3 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Períodos*
                  </label>
                  <select 
                    value={serviceConfig.periodos}
                    onChange={(e) => setServiceConfig(prev => ({ ...prev, periodos: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:border-gray-400"
                  >
                    <option value="">Seleccionar</option>
                    <option value="1">1 semana</option>
                    <option value="2">2 semanas</option>
                    <option value="3">3 semanas</option>
                    <option value="4">4 semanas</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Modelo de demanda*
                </label>
                <select 
                  value={serviceConfig.modeloDemanda}
                  onChange={(e) => setServiceConfig(prev => ({ ...prev, modeloDemanda: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:border-gray-400"
                >
                  <option value="">Seleccionar</option>
                  <option value="Variable">Variable</option>
                  <option value="Constante">Constante</option>
                  <option value="Asegurar Personal">Asegurar Personal</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción del modelo elegido
                </label>
                <div className="w-full border border-gray-200 rounded-lg px-4 py-3 bg-gray-50 text-sm text-gray-700 min-h-[80px]">
                  {serviceConfig.modeloDemanda === "Variable" && (
                    "Este modelo permite que la demanda varíe según patrones históricos y factores externos, adaptándose dinámicamente a las necesidades del servicio."
                  )}
                  {serviceConfig.modeloDemanda === "Constante" && (
                    "Este modelo mantiene una demanda fija y predecible, ideal para servicios con patrones de uso estables y regulares."
                  )}
                  {serviceConfig.modeloDemanda === "Asegurar Personal" && (
                    "Este modelo garantiza la disponibilidad mínima de personal requerido, priorizando la cobertura completa del servicio."
                  )}
                  {!serviceConfig.modeloDemanda && (
                    <span className="text-gray-400 italic">Seleccione un modelo de demanda para ver su descripción</span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rotación del personal*
                </label>
                <select 
                  value={serviceConfig.rotacion}
                  onChange={(e) => setServiceConfig(prev => ({ ...prev, rotacion: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:border-gray-400"
                >
                  <option value="">Seleccionar</option>
                  <option value="Automatica">Rotación Automática [Recomendado]</option>
                  <option value="Diaria">Diaria</option>
                  <option value="Semanal">Semanal</option>
                  <option value="Mensual">Quincenal</option>
            
                </select>
              </div>

              {/* Sección de Personal */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-md font-semibold text-gray-800">Relacionar Personal</h4>
                </div>

                {/* Transfer List para Personal */}
                <div className="grid grid-cols-5 gap-4 items-start">
                  {/* Personal Disponible */}
                  <div className="col-span-2 border border-gray-200 rounded-lg h-80">
                    <div className="bg-gray-50 p-3 border-b border-gray-200">
                      <div className="flex items-center justify-between">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={false}
                            onChange={() => {}}
                            className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded" 
                          />
                          <span className="text-sm font-medium text-gray-700">Available Options</span>
                        </label>
                        <span className="text-xs text-gray-500">
                          {employees.filter(emp => emp.disponible && !serviceConfig.personalAsignado.some(p => p.id === emp.id)).length}/{employees.filter(emp => emp.disponible).length} selected
                        </span>
                      </div>
                    </div>
                    <div className="p-3 h-full">
                      {/* Lista de empleados disponibles */}
                      <div className="space-y-2 h-56 overflow-y-auto">
                        {employees
                          .filter(emp => 
                            emp.disponible && 
                            !serviceConfig.personalAsignado.some(p => p.id === emp.id) &&
                            (emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             emp.cargo.toLowerCase().includes(searchTerm.toLowerCase()))
                          )
                          .map((emp) => (
                            <div 
                              key={emp.id} 
                              className="flex items-center p-2 bg-white rounded border hover:bg-blue-50 transition-colors duration-150 cursor-pointer"
                              onClick={() => setServiceConfig(prev => ({
                                ...prev,
                                personalAsignado: [...prev.personalAsignado, emp]
                              }))}
                            >
                              <div className="flex items-center space-x-2">
                                <input 
                                  type="checkbox" 
                                  checked={false}
                                  readOnly
                                  className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded pointer-events-none" 
                                />
                                <div>
                                  <div className="font-medium text-gray-900 text-sm">{emp.nombre}</div>
                                  <div className="text-xs text-gray-600">{emp.cargo}</div>
                                </div>
                              </div>
                            </div>
                          ))}
                        {employees.filter(emp => 
                          emp.disponible && 
                          !serviceConfig.personalAsignado.some(p => p.id === emp.id) &&
                          (emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           emp.cargo.toLowerCase().includes(searchTerm.toLowerCase()))
                        ).length === 0 && (
                          <div className="text-center py-4 text-gray-500 text-sm">
                            Todo el personal disponible ha sido asignado
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Botones de transferencia */}
                  <div className="col-span-1 flex flex-col items-center justify-center space-y-3">
                    <button 
                      onClick={() => {
                        const availableEmployees = employees.filter(emp => 
                          emp.disponible && 
                          !serviceConfig.personalAsignado.some(p => p.id === emp.id)
                        );
                        setServiceConfig(prev => ({
                          ...prev,
                          personalAsignado: [...prev.personalAsignado, ...availableEmployees]
                        }));
                      }}
                      className="bg-white border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium"
                      title="Mover todos a la derecha"
                    >
                      &gt;
                    </button>
                    <button 
                      onClick={() => setServiceConfig(prev => ({ ...prev, personalAsignado: [] }))}
                      className="bg-white border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium"
                      title="Mover todos a la izquierda"
                    >
                      &lt;
                    </button>
                  </div>

                  {/* Personal Seleccionado */}
                  <div className="col-span-2 border border-gray-200 rounded-lg h-80">
                    <div className="bg-gray-50 p-3 border-b border-gray-200">
                      <div className="flex items-center justify-between">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={false}
                            onChange={() => {}}
                            className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded" 
                          />
                          <span className="text-sm font-medium text-gray-700">Selected Options</span>
                        </label>
                        <span className="text-xs text-gray-500">
                          {serviceConfig.personalAsignado.length}/{employees.filter(emp => emp.disponible).length} selected
                        </span>
                      </div>
                    </div>
                    <div className="p-3 h-full">
                      {/* Lista de empleados seleccionados */}
                      <div className="space-y-2 h-56 overflow-y-auto">
                        {serviceConfig.personalAsignado.length === 0 ? (
                          <div className="text-center py-8 text-gray-500 text-sm">
                            No hay personal seleccionado
                          </div>
                        ) : (
                          serviceConfig.personalAsignado.map((emp) => (
                            <div 
                              key={emp.id} 
                              className="flex items-center p-2 bg-white rounded border hover:bg-red-50 transition-colors duration-150 cursor-pointer"
                              onClick={() => setServiceConfig(prev => ({
                                ...prev,
                                personalAsignado: prev.personalAsignado.filter(e => e.id !== emp.id)
                              }))}
                            >
                              <div className="flex items-center space-x-2">
                                <input 
                                  type="checkbox" 
                                  checked={true}
                                  readOnly
                                  className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded pointer-events-none" 
                                />
                                <div>
                                  <div className="font-medium text-gray-900 text-sm">{emp.nombre}</div>
                                  <div className="text-xs text-gray-600">{emp.cargo}</div>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Botones de navegación */}
          <div className="flex justify-between p-6 bg-gray-50 border-t border-gray-100">
            <button 
              onClick={onBack}
              className="bg-gray-100 text-gray-700 font-medium px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors duration-200 border border-gray-200"
            >
              Atrás
            </button>
            <button 
              onClick={handleSaveConfiguration}
              disabled={!serviceConfig.nombre || !serviceConfig.modeloDemanda || !serviceConfig.periodos || !serviceConfig.rotacion}
              className="bg-blue-500 text-white font-medium px-8 py-3 rounded-lg hover:bg-blue-600 transition-colors duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continuar
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}