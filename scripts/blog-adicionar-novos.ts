import { readFileSync } from "node:fs";
import { join } from "node:path";

import { PrismaClient, type BlogCategory } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL ausente em .env.local");
}

const prisma = new PrismaClient({
  adapter: new PrismaNeon({ connectionString }),
});

type MigratedRow = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  publishedAt: string;
  category: string;
  coverImage?: string;
  tags?: string[];
};

function mapCategory(label: string): BlogCategory {
  const n = label.toUpperCase();
  if (n.includes("JURISPRUD") || n.includes("DECIS")) return "ANALISE_DECISAO";
  if (n.includes("DOGM")) return "DOGMATICA";
  if (n.includes("COMENT") || n.includes("NOTÍCIA") || n.includes("NOTICIA")) {
    return "COMENTARIO";
  }
  return "GERAL";
}

/**
 * 03/12/2026 — só CRIA os posts do JSON que ainda não existem no banco.
 * Diferente de `migrate-blog.ts`, não sobrescreve post que já existe (edições
 * feitas no painel do professor ficam intactas). Sem `--apply`, só lista.
 */
async function main() {
  const apply = process.argv.includes("--apply");
  const jsonPath = join(process.cwd(), "src/data/migrated-posts.json");
  const posts = JSON.parse(readFileSync(jsonPath, "utf8")) as MigratedRow[];
  const existentes = new Set(
    (await prisma.blogPost.findMany({ select: { slug: true } })).map(
      (p) => p.slug,
    ),
  );
  const novos = posts.filter((p) => !existentes.has(p.slug));
  console.log(
    `${posts.length} no JSON · ${existentes.size} no banco · ${novos.length} novos`,
  );
  for (const p of novos) console.log(`  + ${p.slug}`);
  if (!apply) {
    console.log("(simulação — rode com --apply para gravar)");
    return;
  }
  const author = await prisma.user.findFirst({ where: { role: "ADMIN" } });
  if (!author) throw new Error("Nenhum ADMIN no banco");
  for (const post of novos) {
    await prisma.blogPost.create({
      data: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        body: post.body,
        publishedAt: new Date(post.publishedAt),
        coverImage: post.coverImage ?? null,
        status: "PUBLISHED",
        category: mapCategory(post.category),
        authorId: author.id,
      },
    });
    console.log(`✓ ${post.slug}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
