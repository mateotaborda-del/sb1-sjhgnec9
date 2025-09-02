import React, { useState } from "react";
import { Search, Edit, Clock, Calendar, Plus, ChevronDown, ChevronUp } from "lucide-react";

// —— Types ——
interface Employee {
  id: number;
  codigo: string;
  cedula: string;
  nombre: string;
  cargo: string;
  estado: string;
  subservicio?: string;
  centroCosto: string;
  departamento: string;
  lineaCosto: string;
  unidadNegocio: string;
  diasAusencia: number;
  horarioLunes: string;
  horarioSabados: string;
}

interface PersonnelVerificationScreenProps {
  onBack?: () => void;
  onContinue?: () => void;
}

// Day helpers (use L M X J V S D to avoid duplicate keys)
const dayKeys = ["L", "M", "X", "J", "V", "S", "D"] as const;
type DayKey = typeof dayKeys[number];
const dayLabels: Record<DayKey, string> = {
  L: "Lunes",
  M: "Martes",
  X: "Miércoles",
  J: "Jueves",
  V: "Viernes",
  S: "Sábado",
  D: "Domingo",
};
const dayNames = Object.values(dayLabels);

export default function PersonnelVerificationScreen({
  onBack = () => {},
  onContinue = () => {},
}: PersonnelVerificationScreenProps) {
  // —— State ——
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCodigo, setSelectedCodigo] = useState("");
  const [selectedCargo, setSelectedCargo] = useState("");
  const [selectedEstado, setSelectedEstado] = useState("");
  const [collapsedSubservices, setCollapsedSubservices] = useState<Record<string, boolean>>({});
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showDayTimeModal, setShowDayTimeModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [scheduleType, setScheduleType] = useState<"todos" | "lun-vie" | "fin-semana" | null>(null);
  const [selectedDays, setSelectedDays] = useState<DayKey[]>([]);
  const [scheduleConfig, setScheduleConfig] = useState({ inicio: "", fin: "" });

  const [employees] = useState<Employee[]>([
    {
      id: 1,
      codigo: "10000193",
      cedula: "1013666753",
      nombre: "DAYAN ELIANA SANABRIA PEÑARETE",
      cargo: "ASESOR DE SERVICIO",
      estado: "Activo",
      subservicio: "Triage",
      centroCosto: "GESTION DE COMUNICACIONES D...",
      departamento: "SERVICIO EPS - PQR",
      lineaCosto: "UEN",
      unidadNegocio: "GRUPO KERALTY",
      diasAusencia: 26.0,
      horarioLunes: "Lunes a viernes de 6:00 a 18:00",
      horarioSabados: "Sábados de 8:00 a 12:00",
    },
    {
      id: 2,
      codigo: "10000193",
      cedula: "1000126230",
      nombre: "DENIS MARIANA ROMERO SERNA",
      cargo: "ASESOR DE SERVICIO",
      estado: "Activo",
      subservicio: "Triage",
      centroCosto: "GESTION DE COMUNICACIONES D...",
      departamento: "SERVICIO EPS - PQR",
      lineaCosto: "UEN",
      unidadNegocio: "GRUPO KERALTY",
      diasAusencia: 0.0,
      horarioLunes: "Lunes a viernes de 07:00 a 16:00",
      horarioSabados: "Sábados de 08:30 a 11:30",
    },
    {
      id: 3,
      codigo: "10000193",
      cedula: "1014291198",
      nombre: "WILLIAM FERNANDO CASTAÑEDA SOCHA",
      cargo: "ASESOR DE SERVICIO",
      estado: "Activo",
      subservicio: "Triage",
      centroCosto: "GESTION DE COMUNICACIONES D...",
      departamento: "SERVICIO EPS - PQR",
      lineaCosto: "UEN",
      unidadNegocio: "GRUPO KERALTY",
      diasAusencia: 18.0,
      horarioLunes: "Lunes a viernes de 10:00 a 19:00",
      horarioSabados: "Sábados de 07:00 a 12:30",
    },
    {
      id: 4,
      codigo: "10000193",
      cedula: "531354459",
      nombre: "LEIDY JOHANNA DIAZ ERAZO",
      cargo: "ASESOR DE SERVICIO",
      estado: "Activo",
      subservicio: "SubServicio",
      centroCosto: "GESTION DE COMUNICACIONES D...",
      departamento: "SERVICIO EPS - PQR",
      lineaCosto: "UEN",
      unidadNegocio: "GRUPO KERALTY",
      diasAusencia: 0.0,
      horarioLunes: "Lunes a viernes de 6:00 a 18:00",
      horarioSabados: "Sábados de 8:00 a 12:00",
    },
    {
      id: 5,
      codigo: "10000211",
      cedula: "1031149555",
      nombre: "ANGGIE YULIETH AVENDAÑO CIFUENTES",
      cargo: "ASESOR INTEGRAL DE SERVICIOS MEDICOS II",
      estado: "Activo",
      subservicio: "SubServicio",
      centroCosto: "GESTION DE COMUNICACIONES D...",
      departamento: "SERVICIO EPS - PQR",
      lineaCosto: "UEN",
      unidadNegocio: "GRUPO KERALTY",
      diasAusencia: 0.0,
      horarioLunes: "Lunes a viernes de 07:00 a 16:00",
      horarioSabados: "Sábados de 08:30 a 11:30",
    },
    {
      id: 6,
      codigo: "10000120",
      cedula: "79610387",
      nombre: "JOHN GILBER PIÑEROS GOMEZ",
      cargo: "ANALISTA DE SEGUIMIENTO",
      estado: "Activo",
      subservicio: "SubServicio2",
      centroCosto: "GESTION DE COMUNICACIONES D...",
      departamento: "SERVICIO EPS - PQR",
      lineaCosto: "UEN",
      unidadNegocio: "GRUPO KERALTY",
      diasAusencia: 18.0,
      horarioLunes: "Lunes a viernes de 10:00 a 19:00",
      horarioSabados: "Sábados de 07:00 a 12:30",
    },
  ]);

  const subservices = ["Triage", "SubServicio", "SubServicio2"];

  // —— Handlers ——
  const getEmployeesBySubservice = (subservice: string) => {
    return employees
      .filter((emp) =>
        (emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.codigo.includes(searchTerm) ||
          emp.cedula.includes(searchTerm)) &&
        (!selectedCodigo || emp.codigo === selectedCodigo) &&
        (!selectedCargo || emp.cargo === selectedCargo) &&
        (!selectedEstado || emp.estado === selectedEstado)
      )
      .filter((emp) => emp.subservicio === subservice);
  };

  const toggleSubservice = (subservice: string) => {
    setCollapsedSubservices((prev) => ({
      ...prev,
      [subservice]: !prev[subservice],
    }));
  };

  const handleEditSchedule = (employee: Employee) => {
    setSelectedEmployee(employee);
    setShowScheduleModal(true);
  };

  const handleScheduleTypeSelect = (type: "todos" | "lun-vie" | "fin-semana") => {
    setScheduleType(type);
    if (type === "todos") setSelectedDays(["L", "M", "X", "J", "V", "S", "D"]);
    if (type === "lun-vie") setSelectedDays(["L", "M", "X", "J", "V"]);
    if (type === "fin-semana") setSelectedDays(["S", "D"]);
    setShowScheduleModal(false);
    setShowDayTimeModal(true);
  };

  const handleToggleDay = (day: DayKey) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleCloseModals = () => {
    setShowScheduleModal(false);
    setShowDayTimeModal(false);
    setSelectedEmployee(null);
    setScheduleType(null);
    setSelectedDays([]);
    setScheduleConfig({ inicio: "", fin: "" });
  };

  const handleSaveSchedule = () => {
    console.log("Guardando horario:", {
      employee: selectedEmployee,
      type: scheduleType,
      days: selectedDays,
      schedule: scheduleConfig,
    });
    handleCloseModals();
  };

  // —— Render ——
  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center justify-center flex-1">
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-800">Verificar Personal</div>
              <div className="h-0.5 bg-gray-300 w-48 mx-auto mt-2"></div>
            </div>
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 flex items-center gap-2 text-sm font-medium">
            <Plus className="w-4 h-4" />
            Agregar Personal
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="grid grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <input
              type="text"
              placeholder="Código"
              value={selectedCodigo}
              onChange={(e) => setSelectedCodigo(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />

            <input
              type="text"
              placeholder="Número de cédula"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />

            <select
              value={selectedCargo}
              onChange={(e) => setSelectedCargo(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
            >
              <option value="">Selecciona...</option>
              <option value="ASESOR DE SERVICIO">ASESOR DE SERVICIO</option>
              <option value="ASESOR INTEGRAL DE SERVICIOS MEDICOS II">
                ASESOR INTEGRAL DE SERVICIOS MEDICOS II
              </option>
              <option value="ANALISTA DE SEGUIMIENTO">ANALISTA DE SEGUIMIENTO</option>
            </select>

            <select
              value={selectedEstado}
              onChange={(e) => setSelectedEstado(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
            >
              <option value="">Selecciona...</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>

          <div className="flex justify-end mt-4">
            <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 text-sm font-medium">
              Filtrar
            </button>
          </div>
        </div>

        {/* Subservices with Personnel Cards */}
        <div className="space-y-6">
          {subservices.map((subservice) => {
            const subserviceEmployees = getEmployeesBySubservice(subservice);
            const isCollapsed = collapsedSubservices[subservice];

            return (
              <div key={subservice} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div
                  className="bg-blue-500 text-white p-4 cursor-pointer hover:bg-blue-600 transition-colors duration-200"
                  onClick={() => toggleSubservice(subservice)}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-lg">{subservice}</h3>
                    {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                  </div>
                </div>

                {!isCollapsed && (
                  <div className="p-6">
                    {subserviceEmployees.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        No hay personal asignado a este subservicio
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {subserviceEmployees.map((emp) => (
                          <div key={emp.id} className="border border-gray-200 rounded-lg overflow-hidden">
                            {/* Employee Info */}
                            <div className="p-4">
                              <div className="mb-4">
                                <h4 className="font-semibold text-blue-600 text-sm mb-1">{emp.nombre}</h4>
                                <div className="text-xs text-gray-600 space-y-1">
                                  <div>CC. {emp.cedula}</div>
                                  <div>{emp.cargo}</div>
                                  <div>Código: {emp.codigo}</div>
                                </div>
                                <div className="mt-2">
                                  <span
                                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                                      emp.estado === "Activo"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-red-100 text-red-800"
                                    }`}
                                  >
                                    {emp.estado}
                                  </span>
                                </div>
                              </div>

                              {/* Details Grid */}
                              <div className="grid grid-cols-2 gap-y-2 text-xs mb-4">
                                <div>
                                  <div className="text-gray-600">Centro costo</div>
                                  <div className="font-medium text-gray-800">{emp.centroCosto}</div>
                                </div>
                                <div>
                                  <div className="text-gray-600">Departamento</div>
                                  <div className="font-medium text-gray-800">{emp.departamento}</div>
                                </div>
                                <div>
                                  <div className="text-gray-600">Línea costo</div>
                                  <div className="font-medium text-gray-800">{emp.lineaCosto}</div>
                                </div>
                                <div>
                                  <div className="text-gray-600">Unidad Negocio</div>
                                  <div className="font-medium text-gray-800">{emp.unidadNegocio}</div>
                                </div>
                              </div>

                              {/* Schedule Section */}
                              <div className="border-t border-gray-200 pt-4">
                                <div className="flex items-center justify-between mb-3">
                                  <h5 className="font-medium text-gray-700 text-sm">Malla horaria actual</h5>
                                  <button
                                    type="button"
                                    onClick={() => handleEditSchedule(emp)}
                                    className="text-blue-500 hover:text-blue-600 transition-colors duration-200"
                                    aria-label="Editar malla"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                </div>

                                <div className="space-y-2 text-xs">
                                  <div className="flex items-center space-x-2 text-gray-600">
                                    <Clock className="w-3 h-3" />
                                    <span>{emp.horarioLunes}</span>
                                  </div>
                                  <div className="flex items-center space-x-2 text-gray-600">
                                    <Calendar className="w-3 h-3" />
                                    <span>{emp.horarioSabados}</span>
                                  </div>
                                </div>

                                {/* Fijar malla actual */}
                                <div className="mt-3">
                                  <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      defaultChecked
                                      className="h-3 w-3 text-blue-500 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <span className="text-xs text-gray-700">Fijar malla actual</span>
                                  </label>
                                </div>

                                {/* Habilitar para Horas Extras */}
                                <div className="mt-2">
                                  <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      className="h-3 w-3 text-blue-500 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <span className="text-xs text-gray-700">Habilitar para Horas Extras</span>
                                  </label>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={onBack}
            className="bg-gray-500 text-white font-medium px-8 py-3 rounded-lg hover:bg-gray-600 transition-colors duration-200"
          >
            Cancelar
          </button>
          <button
            onClick={onContinue}
            className="bg-blue-500 text-white font-medium px-8 py-3 rounded-lg hover:bg-blue-600 transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            Continuar
          </button>
        </div>

        {/* Modal de Editar Malla - Primera pantalla */}
        {showScheduleModal && selectedEmployee && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[80vh] flex flex-col">
              <div className="p-6 flex-shrink-0">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Editar malla</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="font-medium">{selectedEmployee.nombre}</div>
                    <div>CC. {selectedEmployee.cedula}</div>
                    <div>{selectedEmployee.cargo}</div>
                    <div>Código: {selectedEmployee.codigo}</div>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6">
                {/* Lista de días */}
                <div className="space-y-3 mb-6">
                  {dayNames.map((day) => (
                    <div
                      key={day}
                      className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
                    >
                      <span className="text-gray-700 font-medium">{day}</span>
                      <span className="text-gray-400">-</span>
                    </div>
                  ))}
                </div>

                {/* Botones de acción */}
                <div className="space-y-3 mb-6">
                  <button
                    onClick={() => handleScheduleTypeSelect("todos")}
                    className="w-full bg-blue-50 text-blue-600 border border-blue-200 font-medium px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                  >
                    Editar todos
                  </button>
                  <button
                    onClick={() => handleScheduleTypeSelect("lun-vie")}
                    className="w-full bg-blue-50 text-blue-600 border border-blue-200 font-medium px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                  >
                    Editar lun-vie
                  </button>
                  <button
                    onClick={() => handleScheduleTypeSelect("fin-semana")}
                    className="w-full bg-blue-50 text-blue-600 border border-blue-200 font-medium px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                  >
                    Editar sab-dom
                  </button>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 flex-shrink-0">
                {/* Botones de navegación */}
                <div className="flex justify-center gap-3">
                  <button
                    onClick={handleCloseModals}
                    className="bg-white text-gray-700 border border-gray-300 font-medium px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleCloseModals}
                    className="bg-blue-500 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200"
                  >
                    Guardar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Seleccionar Días y Horario - Segunda pantalla */}
        {showDayTimeModal && selectedEmployee && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[80vh] flex flex-col">
              <div className="p-6 flex-shrink-0">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    Selecciona los días y el horario
                  </h3>

                  {/* Días de la semana */}
                  <div className="flex justify-center gap-2 mb-6">
                    {dayKeys.map((day) => {
                      const isEnabled = selectedDays.includes(day);
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => handleToggleDay(day)}
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors duration-200 ${
                            isEnabled ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6">
                {/* Campos de horario */}
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-blue-600 mb-2">
                        Inicio <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="time"
                        value={scheduleConfig.inicio}
                        onChange={(e) =>
                          setScheduleConfig((prev) => ({ ...prev, inicio: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blue-600 mb-2">
                        Fin <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="time"
                        value={scheduleConfig.fin}
                        onChange={(e) =>
                          setScheduleConfig((prev) => ({ ...prev, fin: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 flex-shrink-0">
                {/* Botones de navegación */}
                <div className="flex justify-center gap-3">
                  <button
                    onClick={handleCloseModals}
                    className="bg-white text-blue-600 border border-blue-600 font-medium px-6 py-2 rounded-lg hover:bg-blue-50 transition-colors duration-200"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSaveSchedule}
                    className="bg-gray-400 text-white font-medium px-6 py-2 rounded-lg transition-colors duration-200 disabled:opacity-50"
                    disabled={!scheduleConfig.inicio || !scheduleConfig.fin || selectedDays.length === 0}
                  >
                    Guardar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}