import { getCockTailDbController } from "@/app/controller/get-cocktail-db.controller";
import { getDrinksWhereIHaveAtLeastOneIngredient } from "@/app/functions/get-cock-tail-by-ingredients.function";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Extract query parameters from the request
  const { searchParams } = request.nextUrl;
  const ingredients = searchParams.getAll("ingredients");

  if (ingredients.length === 0) {
    return NextResponse.json(
      { error: "No ingredients provided" },
      { status: 400 },
    );
  }

  const obj = await getCockTailDbController();
  const cocktails = getDrinksWhereIHaveAtLeastOneIngredient(obj, ingredients);

  return NextResponse.json(cocktails);
}
