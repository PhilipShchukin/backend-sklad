// import { Injectable, OnModuleInit } from '@nestjs/common';
// import { PrismaClient } from '@prisma/generated';

// @Injectable()
// export class PrismaService extends PrismaClient implements OnModuleInit {
//   constructor() {
//     super({
//       datasources: {
//         db: {
//           url: process.env.DATABASE_URL, // <<< ЖИЗНЕННО ВАЖНО
//         },
//       },
//     });
//   }
//   async onModuleInit() {
//     await this.$connect();

//     console.log('✅ Database connected');
//   }
// }

import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/generated';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    console.log('🚀 Подключение к БД...');
    await this.$connect();
    console.log('✅ БД подключена');

    // ✅ 1. Внешний путь (рядом с exe)
    const externalPath = path.join(
      path.dirname(process.execPath),
      'prisma',
      'init.sql',
    );

    // ✅ 2. Внутренний путь (внутри pkg)
    const internalPath = path.join(
      __dirname,
      '..',
      '..',
      '..',
      'prisma',
      'init.sql',
    );

    console.log('📄 externalPath:', externalPath);
    console.log('📄 internalPath:', internalPath);

    let sqlPath = '';

    if (fs.existsSync(externalPath)) {
      sqlPath = externalPath;
      console.log('✅ Используем внешний init.sql');
    } else if (fs.existsSync(internalPath)) {
      sqlPath = internalPath;
      console.log('✅ Используем init.sql из pkg snapshot');
    } else {
      throw new Error('❌ init.sql НЕ НАЙДЕН НИ СНАРУЖИ, НИ ВНУТРИ EXE');
    }

    const sqlFile = fs.readFileSync(sqlPath, 'utf8');

    // ✅ 3. Разбиваем SQL на отдельные команды
    const queries = sqlFile
      .split(';')
      .map((q) => q.trim())
      .filter((q) => q.length > 0);

    console.log(`🚀 Найдено SQL-команд: ${queries.length}`);

    // ✅ 4. Выполняем КАЖДУЮ отдельно
    for (const query of queries) {
      try {
        await this.$executeRawUnsafe(query);
      } catch (err) {
        console.error('❌ Ошибка SQL:\n', query);
        throw err;
      }
    }

    console.log('✅ Все таблицы и типы успешно инициализированы');
  }
}
