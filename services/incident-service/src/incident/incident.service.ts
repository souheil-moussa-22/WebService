import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIncidentInput } from './dto/create-incident.input';
import { UpdateIncidentInput } from './dto/update-incident.input';

@Injectable()
export class IncidentService {
  constructor(private prisma: PrismaService) {}

  async createIncident(input: CreateIncidentInput) {
    return this.prisma.incident.create({
      data: {
        type: input.type,
        location: input.location,
        description: input.description,
        startTime: new Date(input.startTime),
      },
    });
  }

  async findAll() {
    return this.prisma.incident.findMany();
  }

  async findById(id: string) {
    const incident = await this.prisma.incident.findUnique({ where: { id } });
    if (!incident) throw new NotFoundException(`Incident ${id} not found`);
    return incident;
  }

  async updateIncident(input: UpdateIncidentInput) {
    const incident = await this.prisma.incident.findUnique({ where: { id: input.id } });
    if (!incident) throw new NotFoundException(`Incident ${input.id} not found`);
    return this.prisma.incident.update({
      where: { id: input.id },
      data: {
        status: input.status,
        endTime: input.endTime ? new Date(input.endTime) : null,
      },
    });
  }

  async getActiveIncidents() {
    return this.prisma.incident.findMany({ where: { status: 'ACTIVE' } });
  }
}
