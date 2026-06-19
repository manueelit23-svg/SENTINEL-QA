import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    // 1. Creamos el Pool de conexiones usando la URL del .env
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    
    // 2. Envolvemos el pool en el adaptador oficial de Prisma para PostgreSQL
    const adapter = new PrismaPg(pool);
    
    // 3. Inyectamos el adaptador en el constructor de PrismaClient
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
    Logger.log('📦 Conexión a Sentinel DB (PostgreSQL) establecida vía Adapter v7.', 'PrismaService');
  }
}