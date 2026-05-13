import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleInput } from './dto/create-vehicle.input';
import { AddPositionInput } from './dto/add-position.input';

@Injectable()
export class VehicleService {
  constructor(private prisma: PrismaService) {}

  async createVehicle(input: CreateVehicleInput) {
    return this.prisma.vehicle.create({ data: input });
  }

  async findAll() {
    return this.prisma.vehicle.findMany({ include: { positions: { orderBy: { timestamp: 'desc' }, take: 1 } } });
  }

  async findById(id: string) {
    const vehicle = await this.prisma.vehicle.findUnique({ where: { id }, include: { positions: true } });
    if (!vehicle) throw new NotFoundException(`Vehicle ${id} not found`);
    return vehicle;
  }

  async addPosition(input: AddPositionInput) {
    const vehicle = await this.prisma.vehicle.findUnique({ where: { id: input.vehicleId } });
    if (!vehicle) throw new NotFoundException(`Vehicle ${input.vehicleId} not found`);
    return this.prisma.vehiclePosition.create({ data: input });
  }

  async getVehicleHistory(vehicleId: string) {
    return this.prisma.vehiclePosition.findMany({
      where: { vehicleId },
      orderBy: { timestamp: 'desc' },
    });
  }
}
