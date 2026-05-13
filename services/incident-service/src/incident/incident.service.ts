import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIncidentInput } from './dto/create-incident.input';
import { FilterIncidentInput } from './dto/filter-incident.input';

@Injectable()
export class IncidentService {
  constructor(private prisma: PrismaService) {}

  async createIncident(input: CreateIncidentInput) {
    return this.prisma.incident.create({ data: input as any });
  }

  async findAll(filter?: FilterIncidentInput) {
    const where: any = {};
    if (filter?.status) where.status = filter.status;
    if (filter?.type) where.type = filter.type;
    return this.prisma.incident.findMany({ where, orderBy: { createdAt: 'desc' } });
  }

  async updateStatus(id: string, status: string) {
    const incident = await this.prisma.incident.findUnique({ where: { id } });
    if (!incident) throw new NotFoundException(`Incident ${id} not found`);
    return this.prisma.incident.update({ where: { id }, data: { status: status as any } });
  }
}
