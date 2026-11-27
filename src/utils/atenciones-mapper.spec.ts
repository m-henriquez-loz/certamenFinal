import { AtencionesMapper } from './atenciones-mapper';
import { AtencionApi } from '../dto/atencion-api';

describe('AtencionesMapper', () => {
  it('should be defined', () => {
    expect(new AtencionesMapper()).toBeDefined();
  });

  it('should map AtencionApi to Atencion correctly for FONASA, ISAPRE and PARTICULAR', () => {
    const mapper = new AtencionesMapper();

    const apiFonasa: AtencionApi = {
      id: 'AT-101',
      pacienteRut: '19876543-2',
      pacienteNombre: 'Constanza',
      pacienteApellido: 'Valenzuela',
      medicoNombre: 'Roberto',
      medicoApellido: 'Munoz',
      especialidad: 'CARDIOLOGIA',
      fechaHora: '2026-12-01T09:30:00Z',
      prevision: 'FONASA',
      valorConsulta: 45000,
      estado: 'CONFIRMADA',
      boxAtencion: 'Box 304 - Piso 3',
      observacionesInternas: 'Paciente con antecedentes de hipertensión arterial',
      sucursal: 'Clínica Viña del Mar',
      codigoArancelario: 'CARD-01-FON',
    };

    const resFonasa = mapper.toAtencion(apiFonasa);
    expect(resFonasa).toEqual({
      id: 'AT-101',
      paciente: 'C. Valenzuela',
      medico: 'R. Munoz',
      especialidad: 'cardiologia',
      fechaHora: '2026-12-01T09:30:00Z',
      prevision: 'FONASA',
      copago: 9000,
      estado: 'CONFIRMADA',
    });

    const apiIsapre = new AtencionApi();
    apiIsapre.id = 'AT-102';
    apiIsapre.pacienteNombre = 'Diego';
    apiIsapre.pacienteApellido = 'Martinez';
    apiIsapre.medicoNombre = 'Camila';
    apiIsapre.medicoApellido = 'Fernandez';
    apiIsapre.especialidad = 'TRAUMATOLOGIA';
    apiIsapre.fechaHora = '2026-12-01T11:00:00Z';
    apiIsapre.prevision = 'ISAPRE';
    apiIsapre.valorConsulta = 60000;
    apiIsapre.estado = 'PENDIENTE';

    const resIsapre = mapper.toAtencion(apiIsapre);
    expect(resIsapre.copago).toBe(18000);
    expect(resIsapre.especialidad).toBe('traumatologia');
    expect(resIsapre.paciente).toBe('D. Martinez');
    expect(resIsapre.medico).toBe('C. Fernandez');

    const apiParticular = new AtencionApi();
    apiParticular.id = 'AT-103';
    apiParticular.pacienteNombre = 'Valentina';
    apiParticular.pacienteApellido = 'Rivas';
    apiParticular.medicoNombre = 'Matias';
    apiParticular.medicoApellido = 'Sepulveda';
    apiParticular.especialidad = 'PEDIATRIA';
    apiParticular.fechaHora = '2026-12-01T14:15:00Z';
    apiParticular.prevision = 'PARTICULAR';
    apiParticular.valorConsulta = 50000;
    apiParticular.estado = 'REALIZADA';

    const resParticular = mapper.toAtencion(apiParticular);
    expect(resParticular.copago).toBe(50000);
  });
});
