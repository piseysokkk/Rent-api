import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tenancy } from './entities/tenancy.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tenancy])],
})
export class TenanciesModule {}
