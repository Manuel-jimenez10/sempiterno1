import { Test, TestingModule } from '@nestjs/testing';
import { MedicalServicesController } from './medical-services.controller';
import { MedicalServicesService } from './medical-services.service';

describe('MedicalServicesController', () => {
  let controller: MedicalServicesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MedicalServicesController],
      providers: [
        {
          provide: MedicalServicesService,
          useValue: {
            findAll: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<MedicalServicesController>(MedicalServicesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
