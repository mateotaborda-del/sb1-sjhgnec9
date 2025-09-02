import React, { useState } from 'react';
import ServiceCreationForm from './components/ServiceCreationForm';
import SubserviceScreen from './components/SubserviceScreen';
import ServiceConfigScreen from './components/ServiceConfigScreen';
import PersonnelVerificationScreen from './components/PersonnelVerificationScreen';
import StepIndicator from './components/StepIndicator';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [serviceData, setServiceData] = useState({
    centroCosto: 'Urgencias',
    jefe: 'Carlos',
    nombreServicio: 'MiNombreDeServicio',
    agregarSubservicios: true
  });
  
  const getStepLabels = () => {
    if (serviceData.agregarSubservicios) {
      return [
        'Información Básica',
        'Configuración de Subservicios',
        'Verificar Personal',
        'Revisión Final'
      ];
    } else {
      return [
        'Información Básica',
        `Configurar servicio: ${serviceData.centroCosto}`,
        'Verificar Personal',
        'Revisión Final'
      ];
    }
  };

  const handleContinue = (data?: any) => {
    if (data) {
      setServiceData(data);
    }
    
    const maxSteps = serviceData.agregarSubservicios ? 4 : 4;
    if (currentStep < maxSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setServiceData({
      centroCosto: 'Urgencias',
      jefe: 'Carlos',
      nombreServicio: 'MiNombreDeServicio',
      agregarSubservicios: true
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header principal */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sistema de Gestión de Servicios</h1>
              <p className="text-sm text-gray-600 mt-1">Configuración y administración de servicios médicos</p>
            </div>
            <button 
              onClick={handleReset}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
            >
              Reiniciar proceso
            </button>
          </div>
        </div>
      </div>

      {/* Indicador de pasos */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-8">
          <StepIndicator 
            currentStep={currentStep} 
            totalSteps={4} 
            stepLabels={getStepLabels()}
          />
        </div>
      </div>

      {/* Contenido principal */}
      <div className="py-8">
        {currentStep === 1 && (
          <ServiceCreationForm 
            serviceData={serviceData}
            onContinue={handleContinue}
            onBack={handleBack}
          />
        )}
        
        {currentStep === 2 && serviceData.agregarSubservicios && (
          <SubserviceScreen 
            onBack={handleBack}
            onContinue={handleContinue}
          />
        )}

        {currentStep === 2 && !serviceData.agregarSubservicios && (
          <ServiceConfigScreen 
            serviceData={serviceData}
            onBack={handleBack}
            onContinue={handleContinue}
          />
        )}

        {currentStep === 3 && (
          <PersonnelVerificationScreen 
            onBack={handleBack}
            onContinue={handleContinue}
          />
        )}

        {currentStep === 4 && (
          <div className="min-h-screen bg-gray-50 p-8 font-sans">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-8">
                <div className="text-center">
                  <div className="text-sm font-semibold uppercase tracking-wide text-gray-700">Resumen Final</div>
                  <div className="h-0.5 bg-gray-300 w-48 mx-auto mt-2"></div>
                </div>
              </div>

              <div className="bg-white shadow-lg p-8 rounded-xl border border-gray-100">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Servicio Configurado Exitosamente!</h2>
                  <p className="text-gray-600">El servicio y sus subservicios han sido creados correctamente</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-3">Información del Servicio</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Centro de Costo:</span>
                        <span className="font-medium">Urgencias</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Jefe:</span>
                        <span className="font-medium">Carlos</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Nombre:</span>
                        <span className="font-medium">MiNombreDeServicio</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-3">Subservicios Configurados</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total subservicios:</span>
                        <span className="font-medium">2</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Personal asignado:</span>
                        <span className="font-medium">3 empleados</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Estado:</span>
                        <span className="font-medium text-green-600">Activo</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center gap-4">
                  <button 
                    onClick={handleBack}
                    className="bg-gray-100 text-gray-700 font-medium px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors duration-200 border border-gray-200"
                  >
                    Modificar
                  </button>
                  <button 
                    onClick={handleReset}
                    className="bg-primary-500 text-white font-medium px-8 py-3 rounded-lg hover:bg-primary-600 transition-colors duration-200 shadow-sm hover:shadow-md"
                  >
                    Crear Nuevo Servicio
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

export default App;