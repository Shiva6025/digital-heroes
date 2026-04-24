import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

// Simple parser for mysql://root:@localhost:3306/digitalheros
const dbUrl = process.env.DATABASE_URL || "";
const urlMatch = dbUrl.match(/mysql:\/\/([^:]*):([^@]*)@([^:]*):(\d+)\/(.*)/);

const dbConfig = urlMatch 
  ? {
      host: urlMatch[3],
      port: parseInt(urlMatch[4]),
      user: urlMatch[1],
      password: urlMatch[2],
      database: urlMatch[5],
    }
  : {
      host: "localhost",
      port: 3306,
      user: "root",
      password: "",
      database: "digitalheros",
    };

const adapter = new PrismaMariaDb(dbConfig);
export const prisma = new PrismaClient({ adapter });
