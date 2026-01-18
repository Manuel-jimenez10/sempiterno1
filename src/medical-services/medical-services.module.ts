
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicalService } from './entities/medical-service.entity';
import { MedicalServicesService } from './medical-services.service';
import { MedicalServicesController } from './medical-services.controller';
import { UsersModule } from '../users/users.module'; // Import UsersModule for Auth
import { AuthModule } from '../auth/auth.module'; // Import AuthModule

@Module({
  imports: [TypeOrmModule.forFeature([MedicalService]), AuthModule],
  controllers: [MedicalServicesController],
  providers: [MedicalServicesService],
  exports: [MedicalServicesService],
})
export class MedicalServicesModule {}
