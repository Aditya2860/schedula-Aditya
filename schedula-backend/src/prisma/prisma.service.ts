import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import 'dotenv/config';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const connectionUrl = process.env.DATABASE_URL;
    
    if (!connectionUrl) {
      throw new Error('DATABASE_URL environment variable is not set');
    }

    const pool = new Pool({
      connectionString: connectionUrl,
    });

    super({
      adapter: new PrismaPg(pool),
    });
  }
}
