import React, { useState } from "react";
import { Pencil, X, FileText, Plus, Search, Calendar, Users } from "lucide-react";

interface Subservicio {
  id: number;
  nombre: string;
  modelo: string;
  fecha: string;
  periodos: number;
}

interface Employee {
  id: number;
  nombre: string;
  cargo: string;
  fechasAusencias: number;
  disponible: boolean;
}

interface SubserviceScreenProps {
  onBack: () => void;
  onContinue: () => void;
}

export default function SubserviceScreen({ onBack, onContinue }: SubserviceScreenProps) {
  // Iniciar con tabla vacía
  const [subservicios, setSubservicios] = useState<Subservicio[]>([]);

  const [selectedSubservice, setSelectedSubservice] = useState<number | null>(null);
  const [showPersonnelModal, setShowPersonnelModal] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [editingSubservice, setEditingSubservice] = useState<Subservicio | null>(null);
  const [isEditMode, setIsEditMode] = useState(false); // Para distinguir entre agregar y editar
  const [searchTerm, setSearchTerm] = useState("");
  const [savedConfigurations, setSavedConfigurations] = useState<{[key: number]: any}>({});

  const [employees] = useState<Employee[]>([
    { id: 1, nombre: "Dr. Carlos Mendoza", cargo: "Médico General", fechasAusencias: 5, disponible: true },
    { id: 2, nombre: "Enf. Ana García", cargo: "Enfermera", fechasAusencias: 0, disponible: true },
    { id: 3, nombre: "Aux. María López", cargo: "Auxiliar", fechasAusencias: 2, disponible: false },
    { id: 4, nombre: "Dr. Luis Pérez", cargo: "Médico Especialista", fechasAusencias: 1, disponible: true },
  ]);

  const [subserviceConfig, setSubserviceConfig] = useState({
    nombre: "",
    fechaInicio: "",
    periodos: "",
    modeloDemanda: "",
    descripcion: "",
    rotacion: "",
    personalAsignado: [] as Employee[]
  });

  const handleDelete = (id: number) => {
    setSubservicios(prev => prev.filter(s => s.id !== id));
    // También eliminar la configuración guardada
    setSavedConfigurations(prev => {
      const newConfig = { ...prev };
      delete newConfig[id];
      return newConfig;
    });
  };

  // Función para abrir modal en modo "agregar"
  const handleAddSubservice = () => {
    setIsEditMode(false);
    setEditingSubservice(null);
    setSubserviceConfig({
      nombre: "",
      fechaInicio: "",
      periodos: "",
      modeloDemanda: "",
      descripcion: "",
      rotacion: "",
      personalAsignado: []
    });
    setShowConfigModal(true);
  };

  // Función para abrir modal en modo "editar"
  const handleEdit = (subservice: Subservicio) => {
    setIsEditMode(true);
    setEditingSubservice(subservice);
    
    // Cargar la configuración guardada si existe
    const savedConfig = savedConfigurations[subservice.id];
    setSubserviceConfig({
      nombre: savedConfig?.nombre || subservice.nombre,
      fechaInicio: savedConfig?.fechaInicio || "",
      periodos: savedConfig?.periodos || subservice.periodos.toString(),
      modeloDemanda: savedConfig?.modeloDemanda || subservice.modelo,
      descripcion: savedConfig?.descripcion || "",
      rotacion: savedConfig?.rotacion || "",
      personalAsignado: savedConfig?.personalAsignado || []
    });
    setShowConfigModal(true);
  };

  const handleShowSummary = (subservice: Subservicio) => {
    setSelectedSubservice(subservice.id);
    setShowSummaryModal(true);
  };

  const handleSaveConfiguration = () => {
    if (isEditMode && editingSubservice) {
      // Modo editar: actualizar subservicio existente
      setSubservicios(prev => prev.map(s => 
        s.id === editingSubservice.id 
          ? {
              ...s,
              nombre: subserviceConfig.nombre,
              modelo: subserviceConfig.modeloDemanda,
              periodos: parseInt(subserviceConfig.periodos) || 0
            }
          : s
      ));
      
      setSavedConfigurations(prev => ({
        ...prev,
        [editingSubservice.id]: {
          ...subserviceConfig,
          personalAsignado: subserviceConfig.personalAsignado
        }
      }));
    } else {
      // Modo agregar: crear nuevo subservicio
      const newId = subservicios.length > 0 ? Math.max(...subservicios.map(s => s.id)) + 1 : 1;
      const newSubservice: Subservicio = {
        id: newId,
        nombre: subserviceConfig.nombre || `Subservicio ${newId}`,
        modelo: subserviceConfig.modeloDemanda,
        fecha: new Date().toLocaleDateString('es-ES'),
        periodos: parseInt(subserviceConfig.periodos) || 0,
      };
      
      setSubservicios(prev => [...prev, newSubservice]);
      
      setSavedConfigurations(prev => ({
        ...prev,
        [newId]: {
          ...subserviceConfig,
          personalAsignado: subserviceConfig.personalAsignado
        }
      }));
    }
    
    setShowConfigModal(false);
    setEditingSubservice(null);
    setIsEditMode(false);
  };

  const handleCancelConfiguration = () => {
    setShowConfigModal(false);
    setEditingSubservice(null);
    setIsEditMode(false);
    setSubserviceConfig({
      nombre: "",
      fechaInicio: "",
      periodos: "",
      modeloDemanda: "",
      descripcion: "",
      rotacion: "",
      personalAsignado: []
    });
  };

  const filteredEmployees = employees.filter(emp => 
    emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.cargo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header con título */}
        <div className="flex items-center justify-center mb-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <FileText className="w-6 h-6 text-blue-500" />
              <span className="text-xl font-semibold text-gray-800">Gestión de Subservicios</span>
              <FileText className="w-6 h-6 text-blue-500" />
            </div>
            <div className="h-0.5 bg-gray-300 w-64 mx-auto"></div>
          </div>
        </div>

        {/* Lista de Subservicios */}
        <div className="bg-white shadow-lg rounded-xl border border-gray-100">
          {/* Botón Agregar Subservicio */}
          <div className="p-6 border-b border-gray-100">
            <button 
              onClick={handleAddSubservice}
              className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-600 transition-all duration-200 flex items-center justify-center gap-2 font-medium"
            >
              <Plus className="w-5 h-5" />
              Agregar Subservicio
            </button>
          </div>

          {/* Tabla de subservicios */}
          {subservicios.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-500 mb-2">No hay subservicios configurados</h3>
              <p className="text-gray-400 text-sm">Haz clic en "Agregar Subservicio" para comenzar</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-4 text-left font-semibold text-gray-700">Nombre del subservicio</th>
                    <th className="px-4 py-4 text-left font-semibold text-gray-700">Modelo de demanda</th>
                    <th className="px-3 py-4 text-center font-semibold text-gray-700">Editar</th>
                    <th className="px-3 py-4 text-center font-semibold text-gray-700">Eliminar</th>
                    <th className="px-3 py-4 text-center font-semibold text-gray-700">Resumen</th>
                    <th className="px-4 py-4 text-center font-semibold text-gray-700">Fecha Inicio</th>
                    <th className="px-4 py-4 text-center font-semibold text-gray-700">Períodos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {subservicios.map((s) => (
                    <tr key={s.id} className="hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-4 py-4 font-medium text-gray-900">{s.nombre}</td>
                      <td className="px-4 py-4 text-gray-700">
                        {savedConfigurations[s.id]?.modeloDemanda ? (
                          savedConfigurations[s.id].modeloDemanda
                        ) : (
                          <span className="text-gray-400 italic text-sm">Sin configurar</span>
                        )}
                      </td>
                      <td className="px-3 py-4 text-center">
                        <button 
                          onClick={() => handleEdit(s)}
                          className="p-2 rounded-lg hover:bg-blue-50 transition-colors duration-200 group"
                        >
                          <Pencil className="w-4 h-4 text-gray-500 group-hover:text-blue-600" />
                        </button>
                      </td>
                      <td className="px-3 py-4 text-center">
                        <button 
                          onClick={() => handleDelete(s.id)}
                          className="p-2 rounded-lg hover:bg-red-50 transition-colors duration-200 group"
                        >
                          <X className="w-4 h-4 text-gray-500 group-hover:text-red-600" />
                        </button>
                      </td>
                      <td className="px-3 py-4 text-center">
                        <button 
                          onClick={() => handleShowSummary(s)}
                          className="p-2 rounded-lg hover:bg-blue-50 transition-colors duration-200 group"
                          disabled={!savedConfigurations[s.id]}
                        >
                          <FileText 
                            className={`w-4 h-4 ${savedConfigurations[s.id] ? 'text-green-600' : 'text-gray-400'}`} 
                          />
                        </button>
                      </td>
                      <td className="px-4 py-4 text-center text-gray-700">
                        {savedConfigurations[s.id]?.fechaInicio ? (
                          new Date(savedConfigurations[s.id].fechaInicio).toLocaleDateString('es-ES')
                        ) : (
                          <span className="text-gray-400 italic text-sm">-</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-center font-medium text-gray-900">
                        {savedConfigurations[s.id]?.periodos ? (
                          `${savedConfigurations[s.id].periodos} sem.`
                        ) : (
                          <span className="text-gray-400 italic text-sm">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Botones de navegación */}
          <div className="flex justify-between p-6 bg-gray-50 border-t border-gray-100">
            <button 
              onClick={onBack}
              className="bg-gray-100 text-gray-700 font-medium px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors duration-200 border border-gray-200"
            >
              Atrás
            </button>
            <button 
              onClick={onContinue}
              className="bg-blue-500 text-white font-medium px-8 py-3 rounded-lg hover:bg-blue-600 transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              Continuar
            </button>
          </div>
        </div>

        {/* Modal de Configuración del Subservicio */}
        {showConfigModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {isEditMode ? `Editar Subservicio: ${editingSubservice?.nombre}` : 'Agregar Nuevo Subservicio'}
                  </h3>
                  <button 
                    onClick={handleCancelConfiguration}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre del subservicio*
                    </label>
                    <input 
                      type="text" 
                      value={subserviceConfig.nombre}
                      onChange={(e) => setSubserviceConfig(prev => ({ ...prev, nombre: e.target.value }))}
                      placeholder="Ingrese el nombre del subservicio"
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
                          value={subserviceConfig.fechaInicio}
                          onChange={(e) => setSubserviceConfig(prev => ({ ...prev, fechaInicio: e.target.value }))}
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
                        value={subserviceConfig.periodos}
                        onChange={(e) => setSubserviceConfig(prev => ({ ...prev, periodos: e.target.value }))}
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
                      value={subserviceConfig.modeloDemanda}
                      onChange={(e) => setSubserviceConfig(prev => ({ ...prev, modeloDemanda: e.target.value }))}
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
                      {subserviceConfig.modeloDemanda === "Variable" && (
                        "Este modelo permite que la demanda varíe según patrones históricos y factores externos, adaptándose dinámicamente a las necesidades del servicio."
                      )}
                      {subserviceConfig.modeloDemanda === "Constante" && (
                        "Este modelo mantiene una demanda fija y predecible, ideal para servicios con patrones de uso estables y regulares."
                      )}
                      {subserviceConfig.modeloDemanda === "Asegurar Personal" && (
                        "Este modelo garantiza la disponibilidad mínima de personal requerido, priorizando la cobertura completa del servicio."
                      )}
                      {!subserviceConfig.modeloDemanda && (
                        <span className="text-gray-400 italic">Seleccione un modelo de demanda para ver su descripción</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rotación del personal*
                    </label>
                    <select 
                      value={subserviceConfig.rotacion}
                      onChange={(e) => setSubserviceConfig(prev => ({ ...prev, rotacion: e.target.value }))}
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
                              {employees.filter(emp => emp.disponible && !subserviceConfig.personalAsignado.some(p => p.id === emp.id)).length}/{employees.filter(emp => emp.disponible).length} selected
                            </span>
                          </div>
                        </div>
                        <div className="p-3 h-full">
                          {/* Buscador */}
                          <div className="relative mb-3 hidden">
                            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                            <input 
                              type="text"
                              placeholder="Buscar personal..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            />
                          </div>
                          
                          {/* Lista de empleados disponibles */}
                          <div className="space-y-2 h-56 overflow-y-auto">
                            {employees
                              .filter(emp => 
                                emp.disponible && 
                                !subserviceConfig.personalAsignado.some(p => p.id === emp.id) &&
                                (emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                 emp.cargo.toLowerCase().includes(searchTerm.toLowerCase()))
                              )
                              .map((emp) => (
                                <div 
                                  key={emp.id} 
                                  className="flex items-center p-2 bg-white rounded border hover:bg-blue-50 transition-colors duration-150 cursor-pointer"
                                  onClick={() => setSubserviceConfig(prev => ({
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
                              !subserviceConfig.personalAsignado.some(p => p.id === emp.id) &&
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
                              !subserviceConfig.personalAsignado.some(p => p.id === emp.id)
                            );
                            setSubserviceConfig(prev => ({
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
                          onClick={() => setSubserviceConfig(prev => ({ ...prev, personalAsignado: [] }))}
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
                              {subserviceConfig.personalAsignado.length}/{employees.filter(emp => emp.disponible).length} selected
                            </span>
                          </div>
                        </div>
                        <div className="p-3 h-full">
                          {/* Lista de empleados seleccionados */}
                          <div className="space-y-2 h-56 overflow-y-auto">
                            {subserviceConfig.personalAsignado.length === 0 ? (
                              <div className="text-center py-8 text-gray-500 text-sm">
                                No hay personal seleccionado
                              </div>
                            ) : (
                              subserviceConfig.personalAsignado.map((emp) => (
                                <div 
                                  key={emp.id} 
                                  className="flex items-center p-2 bg-white rounded border hover:bg-red-50 transition-colors duration-150 cursor-pointer"
                                  onClick={() => setSubserviceConfig(prev => ({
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

              <div className="flex justify-end gap-3 p-6 bg-gray-50 border-t border-gray-200">
                <button 
                  onClick={handleCancelConfiguration}
                  className="bg-gray-100 text-gray-700 font-medium px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors duration-200 border border-gray-200"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveConfiguration}
                  disabled={!subserviceConfig.nombre || !subserviceConfig.modeloDemanda || !subserviceConfig.periodos || !subserviceConfig.rotacion}
                  className="bg-blue-500 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isEditMode ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Resumen */}
        {showSummaryModal && selectedSubservice && savedConfigurations[selectedSubservice] && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Resumen de Configuración: {savedConfigurations[selectedSubservice].nombre}
                  </h3>
                  <button 
                    onClick={() => setShowSummaryModal(false)}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                <div className="space-y-6">
                  {/* Información general */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Información General</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Nombre:</span>
                        <span className="ml-2 font-medium">{savedConfigurations[selectedSubservice].nombre}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Fecha de inicio:</span>
                        <span className="ml-2 font-medium">{savedConfigurations[selectedSubservice].fechaInicio || 'No definida'}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Períodos:</span>
                        <span className="ml-2 font-medium">{savedConfigurations[selectedSubservice].periodos} semanas</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Modelo de demanda:</span>
                        <span className="ml-2 font-medium">{savedConfigurations[selectedSubservice].modeloDemanda}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-gray-600">Rotación del personal:</span>
                        <span className="ml-2 font-medium">{savedConfigurations[selectedSubservice].rotacion}</span>
                      </div>
                    </div>
                  </div>

                  {/* Personal asignado */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Personal Asignado</h4>
                    {savedConfigurations[selectedSubservice].personalAsignado.length === 0 ? (
                      <p className="text-gray-500 text-sm">No hay personal asignado</p>
                    ) : (
                      <>
                        <div className="space-y-2 mb-4">
                          {savedConfigurations[selectedSubservice].personalAsignado.map((emp: Employee) => (
                            <div key={emp.id} className="flex items-center justify-between p-2 bg-white rounded border">
                              <div>
                                <span className="font-medium text-gray-900">{emp.nombre}</span>
                                <span className="text-gray-500 ml-2">- {emp.cargo}</span>
                              </div>
                              {emp.fechasAusencias > 0 && (
                                <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                                  {emp.fechasAusencias} ausencias
                                </span>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Segmentación por cargos */}
                        <div className="border-t border-blue-200 pt-3">
                          <h5 className="text-sm font-semibold text-gray-700 mb-2">Segmentación por Cargos</h5>
                          <div className="grid grid-cols-3 gap-3">
                            {Object.entries(savedConfigurations[selectedSubservice].personalAsignado.reduce((acc: {[key: string]: number}, emp: Employee) => {
                              acc[emp.cargo] = (acc[emp.cargo] || 0) + 1;
                              return acc;
                            }, {})).map(([cargo, count]) => (
                              <div key={cargo} className="bg-white p-2 rounded border text-center">
                                <div className="text-xs text-gray-600">{cargo}</div>
                                <div className="text-lg font-bold text-blue-600">{count}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 p-6 bg-gray-50 border-t border-gray-200">
                <button 
                  onClick={() => setShowSummaryModal(false)}
                  className="bg-blue-500 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors duration-200 shadow-sm hover:shadow-md"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}