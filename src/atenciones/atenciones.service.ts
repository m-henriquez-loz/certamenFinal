import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { AtencionApi } from '../dto/atencion-api';
import axios from 'axios';

@Injectable()
export class AtencionesService {
  async getAtenciones(): Promise<AtencionApi[]> {
    try {
      const atencionesApi = await axios.get<AtencionApi[]>(
        'http://localhost:3001/api/atenciones',
      );
      return atencionesApi.data;
    } catch {
      throw new InternalServerErrorException(
        'Error al consultar el servicio de atenciones médicas',
      );
    }
  }

  async getAtencionById(id: string): Promise<AtencionApi> {
    try {
      const atencionApi = await axios.get<AtencionApi>(
        `http://localhost:3001/api/atenciones/${id}`,
      );
      return atencionApi.data;
    } catch (ex) {
      if (axios.isAxiosError(ex) && ex.response?.status === 404) {
        throw new NotFoundException(
          `Atención médica con identificador ${id} no encontrada`,
        );
      }
      throw new InternalServerErrorException(
        'Error al consultar el detalle de la atención médica',
      );
    }
  }
}
