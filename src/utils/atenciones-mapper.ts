import { Atencion } from '../dto/atencion';
import { AtencionApi } from '../dto/atencion-api';

export class AtencionesMapper {
  public toAtencion(atencionApi: AtencionApi): Atencion {
    const atencion = new Atencion();
    atencion.id = atencionApi?.id;
    atencion.paciente =
      atencionApi?.pacienteNombre && atencionApi?.pacienteApellido
        ? `${atencionApi.pacienteNombre.charAt(0)}. ${atencionApi.pacienteApellido}`
        : '';
    atencion.medico =
      atencionApi?.medicoNombre && atencionApi?.medicoApellido
        ? `${atencionApi.medicoNombre.charAt(0)}. ${atencionApi.medicoApellido}`
        : '';
    atencion.especialidad = atencionApi?.especialidad?.toLowerCase();
    atencion.fechaHora = atencionApi?.fechaHora;
    atencion.prevision = atencionApi?.prevision;
    atencion.copago = this.calcularCopago(
      atencionApi?.prevision,
      atencionApi?.valorConsulta,
    );
    atencion.estado = atencionApi?.estado;

    return atencion;
  }

  private calcularCopago(prevision: string, valorConsulta: number): number {
    const valor = valorConsulta ?? 0;
    const prev = prevision?.toUpperCase();

    if (prev === 'FONASA') {
      return valor * 0.2;
    }
    if (prev === 'ISAPRE') {
      return valor * 0.3;
    }
    return valor;
  }
}
