import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.category.createMany({
    data: [
      { name: "Breakfast", slug: "breakfast" },
      { name: "Vegetarian", slug: "vegetarian" },
      { name: "Quick & Easy", slug: "quick-easy" },
      { name: "Dinner", slug: "dinner" },
      { name: "Dessert", slug: "dessert" },
    ],
    skipDuplicates: true,
  });

  console.log("Categories seeded successfully");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });