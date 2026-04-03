const { reverseString, countVowels, exercice3 } = require("./main");

function testLogic() {
  console.log("=== Tests de Logique ===");

  exercice3();

  const testStr = "JavaScript";
  const reversed = reverseString(testStr);
  console.log(`Inversion de "${testStr}" : ${reversed} (Attendu: tpircSavaJ)`);
  if (reversed === "tpircSavaJ") {
    console.log(" Succès: Inversion correcte.");
  } else {
    console.log("Échec: Inversion incorrecte.");
  }

  const vowelStr = "Hello World";
  const vowels = countVowels(vowelStr);
  console.log(`Voyelles dans "${vowelStr}" : ${vowels} (Attendu: 3)`);
  if (vowels === 3) {
    console.log(" Succès: Comptage correct.");
  } else {
    console.log(" Échec: Comptage incorrect.");
  }

  const vowelStr2 = "AEIOUaeiou";
  const vowels2 = countVowels(vowelStr2);
  console.log(`Voyelles dans "${vowelStr2}" : ${vowels2} (Attendu: 10)`);
  if (vowels2 === 10) {
    console.log(" Succès: Comptage correct (majuscules incluses).");
  } else {
    console.log(" Échec: Comptage incorrect.");
  }
}

testLogic();
process.exit(0);
