
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { MedicalService } from './entities/medical-service.entity';

@Injectable()
export class MedicalServicesService {
  constructor(
    @InjectRepository(MedicalService)
    private medicalServiceRepository: Repository<MedicalService>,
  ) {}

  create(data: Partial<MedicalService>) {
    const service = this.medicalServiceRepository.create(data);
    return this.medicalServiceRepository.save(service);
  }

  findAll(startDate?: string, endDate?: string) {
    const query: any = {};
    const start = startDate ? new Date(startDate) : new Date('1900-01-01');
    const end = endDate ? new Date(endDate) : new Date('2100-01-01');

    // Si hay endDate, nos aseguramos de que incluya todo el día (hasta las 23:59:59)
    if (endDate) {
      end.setHours(23, 59, 59, 999);
    }

    query.availableDate = Between(start, end);
    return this.medicalServiceRepository.find({ where: query });
  }

  async findOne(id: string): Promise<MedicalService | null> {
    return this.medicalServiceRepository.findOne({ where: { id: id as any } });
  }

  async update(id: string, data: Partial<MedicalService>): Promise<MedicalService | null> {
    await this.medicalServiceRepository.update(id, data);
    return this.findOne(id);
  }

  remove(id: string) {
    return this.medicalServiceRepository.softDelete(id);
  }
}
