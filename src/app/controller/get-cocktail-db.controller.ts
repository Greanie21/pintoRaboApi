/* eslint-disable @typescript-eslint/no-explicit-any */
import { readFileSync } from "fs";
import { join } from "path";
import { IDrink } from "../interfaces/drink.interface";

export async function getCockTailDbController(): Promise<IDrink[]> {
  const _obj: IDrink[] = [];
  const alphabetArray: string[] = Array.from({ length: 26 }, (_, i) =>
    String.fromCharCode(97 + i),
  );

  for (const letter of alphabetArray) {
    const a = getCockTailFromFiles(letter);

    if (a.length > 0) {
      _obj.push(...a);
    }
  }

  return _obj;
}

function getCockTailFromFiles(letter: string): IDrink[] {
  try {
    // Read the JSON file synchronously
    const filePath = join(
      process.cwd(),
      "src/assets/cock-tail-db",
      `${letter.toUpperCase()}.json`,
    );
    const data = JSON.parse(readFileSync(filePath, "utf-8"));

    return drinkFactory(data.drinks);
  } catch (error) {
    console.error(`Error reading file for letter ${letter}:`, error);
    return [];
  }
}

function drinkFactory(drinkUnformatted: any): IDrink[] {
  if (!drinkUnformatted || drinkUnformatted.length === 0) {
    return [];
  }

  return drinkUnformatted.map((element: any) => {
    const formattedDrink: IDrink = {
      idDrink: -1,
      strDrink: "",
      strDrinkAlternate: "",
      strTags: "",
      strVideo: "",
      strCategory: "",
      strIBA: "",
      strAlcoholic: "",
      strGlass: "",
      strInstructions: "",
      strInstructionsES: "",
      strInstructionsDE: "",
      strInstructionsFR: "",
      strInstructionsIT: "",
      strInstructionsZH_HANS: "",
      strInstructionsZH_HANT: "",
      strDrinkThumb: "",
      ingredients: [],
      strImageSource: "",
      strImageAttribution: "",
      strCreativeCommonsConfirmed: "",
      dateModified: "",
      ...element,
    };

    ingredientsFactory(element, formattedDrink);
    formattedDrink.strDrink = formattedDrink.strDrink?.toLowerCase();

    return formattedDrink;
  });
}

function ingredientsFactory(element: any, formattedDrink: IDrink) {
  let index = 1;
  while (true) {
    const ingredient = element[`strIngredient${index}`] || "";
    const measure = element[`strMeasure${index}`] || "";

    if (!ingredient && !measure) break;

    formattedDrink.ingredients.push({
      id: null,
      name: ingredient.toLowerCase(),
      measure: measure.toLowerCase(),
    });

    index++;
  }
}
