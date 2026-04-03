const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

/**
 * Exercice 1: VAT calculation
 */
async function exercice1() {
  console.log("\n--- Exercice 1: Calcul de la TVA ---");
  const priceStr = await askQuestion("Entrez le prix HT : ");
  const price = parseFloat(priceStr);

  if (isNaN(price)) {
    console.log("Veuillez entrer un nombre valide.");
    return;
  }

  const vatRate = 0.185;
  const finalPrice = price * (1 + vatRate);
  console.log(
    `Le prix final TTC avec une TVA de 18,5% est : ${finalPrice.toFixed(2)}`,
  );
}

/**
 * Exercice 2: Multiplication table
 */
async function exercice2() {
  console.log("\n--- Exercice 2: Table de multiplication ---");
  let number;

  while (true) {
    const input = await askQuestion("Entrez un nombre entre 2 et 9 : ");
    number = parseInt(input);

    if (!isNaN(number) && number >= 2 && number <= 9) {
      break;
    }
    console.log("Erreur : le nombre doit être compris entre 2 et 9.");
  }

  console.log(`Table de multiplication de ${number} :`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
  }
}

/**
 * Exercice 3: Array operations
 */
function exercice3() {
  console.log("\n--- Exercice 3: Opérations sur les tableaux ---");
  const values = [3, 11, 7, 2, 9, 10];
  console.log("Tableau :", values);

  // Somme
  const sum = values.reduce((acc, curr) => acc + curr, 0);
  console.log("Somme :", sum);

  // Moyenne
  const average = (arr) =>
    arr.reduce((acc, curr) => acc + curr, 0) / arr.length;
  console.log("Moyenne :", average(values).toFixed(2));

  // Max et Min
  const getMaxMin = (arr) => {
    return {
      max: Math.max(...arr),
      min: Math.min(...arr),
    };
  };
  const { max, min } = getMaxMin(values);
  console.log(`Maximum : ${max}, Minimum : ${min}`);
}

/**
 * Exercice 4: Temperature conversion
 */
async function exercice4() {
  console.log("\n--- Exercice 4: Conversion de température ---");

  // C to F
  const celsiusStr = await askQuestion("Entrez la température en Celsius : ");
  const celsius = parseFloat(celsiusStr);
  if (!isNaN(celsius)) {
    const fahrenheit = (celsius * 9) / 5 + 32;
    console.log(`${celsius}°C = ${fahrenheit.toFixed(2)}°F`);
  } else {
    console.log("Entrée invalide pour Celsius.");
  }

  // F to C (Function)
  const fahrenheitToCelsius = (f) => ((f - 32) / 9) * 5;

  const fStr = await askQuestion(
    "Entrez la température en Fahrenheit pour conversion en Celsius : ",
  );
  const fVal = parseFloat(fStr);
  if (!isNaN(fVal)) {
    console.log(`${fVal}°F = ${fahrenheitToCelsius(fVal).toFixed(2)}°C`);
  } else {
    console.log("Entrée invalide pour Fahrenheit.");
  }
}

/**
 * Exercice 5: String reversal
 */
function reverseString(str) {
  return str.split("").reverse().join("");
}

async function exercice5() {
  console.log("\n--- Exercice 5: Inversion de chaîne ---");
  const input = await askQuestion("Entrez une chaîne à inverser : ");
  console.log("Chaîne inversée :", reverseString(input));
}

/**
 * Exercice 6: Vowel counting
 */
function countVowels(str) {
  const vowels = ["a", "e", "i", "o", "u"];
  let count = 0;
  const lowerStr = str.toLowerCase();

  for (let char of lowerStr) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

async function exercice6() {
  console.log("\n--- Exercice 6: Comptage des voyelles ---");
  const input = await askQuestion("Entrez une chaîne : ");
  console.log("Nombre de voyelles :", countVowels(input));
}

/**
 * Menu principal
 */
async function mainMenu() {
  if (require.main === module) {
    while (true) {
      console.log("\n=== Menu des Exercices ===");
      console.log("1. Calcul de la TVA");
      console.log("2. Table de multiplication");
      console.log("3. Opérations sur les tableaux");
      console.log("4. Conversion de température");
      console.log("5. Inversion de chaîne");
      console.log("6. Comptage des voyelles");
      console.log("0. Quitter");

      const choice = await askQuestion("Choisissez un exercice (0-6) : ");

      switch (choice) {
        case "1":
          await exercice1();
          break;
        case "2":
          await exercice2();
          break;
        case "3":
          exercice3();
          break;
        case "4":
          await exercice4();
          break;
        case "5":
          await exercice5();
          break;
        case "6":
          await exercice6();
          break;
        case "0":
          console.log("Au revoir !");
          rl.close();
          return;
        default:
          console.log("Choix invalide.");
      }
    }
  }
}

mainMenu();

module.exports = {
  exercice1,
  exercice2,
  exercice3,
  exercice4,
  exercice5,
  exercice6,
  reverseString,
  countVowels,
};
