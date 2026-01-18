import { Test, TestingModule } from '@nestjs/testing';
import { MedicalServicesService } from './medical-services.service';

describe('MedicalServicesService', () => {
  let service: MedicalServicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MedicalServicesService],
    }).compile();

    service = module.get<MedicalServicesService>(MedicalServicesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
