let age = prompt("Enter your age");
let type = prompt("Enter movie type (regular or 3D)");
let time = prompt("Enter time of day (matinee or evening)");

function checkTicketPrice(age, type, time) {
  switch (true) {
    case age < 10 && type === "regular" && time === "matinee":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 5 ლარი.");

    case age < 10 && type === "regular" && time === "evening":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 10 ლარი.");

    case age < 10 && type === "3d" && time === "matinee":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 10 ლარი.");

    case age < 10 && type === "3d" && time === "evening":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 15 ლარი.");

    case age > 10 && age < 65 && type === "regular" && time === "matinee":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 15 ლარი.");

    case age > 10 && age < 65 && type === "regular" && time === "evening":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 20 ლარი.");

    case age > 10 && age < 65 && type === "3d" && time === "matinee":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 20 ლარი.");

    case age > 10 && age < 65 && type === "3d" && time === "evening":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 25 ლარი.");

    case age > 65 && type === "regular" && time === "matinee":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 10 ლარი.");

    case age > 65 && type === "regular" && time === "evening":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 15 ლარი.");

    case age > 65 && type === "3d" && time === "matinee":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 15 ლარი.");

    case age > 65 && type === "3d" && time === "evening":
      return (document.getElementById("priceText").innerHTML =
        "ბილეთის ფასი თქვენთვის არის : 20 ლარი.");

    default:
      return (document.getElementById("priceText").innerHTML =
        "მონაცემები არასწორია.");
  }
}

checkTicketPrice(age, type, time);
