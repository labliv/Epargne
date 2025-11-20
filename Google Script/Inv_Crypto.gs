// CRYPTO
// MONTANT
// Fonction qui ouvre le formulaire HTML
function Montant_CRYPTO() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CRYPTO");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée CRYPTO introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs (noms des crypto)
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("CRYPTO_montant");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation total achat");
}

// Fonction appelée depuis le formulaire HTML pour mettre à jour "Total achat"
function appliquer_montant_CRYPTO(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CRYPTO");
  if (!plage) throw new Error("Plage CRYPTO introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Total achat");

  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur]; // garde la valeur initiale
    var totalActuel = valeurs[i][colTotal] || 0; // récupère le total actuel ou 0
    var item = data.find(d => d.nom === nom);

    if (item && item.montant != null) {
      // Additionne le montant du formulaire au total existant
      majColonne.push([totalActuel + item.montant]);
    } else {
      // garde l’existant si pas de nouvelle valeur
      majColonne.push([totalActuel]);
    }
  }

  // Écriture uniquement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}


// QUANTITE
// Ouvre la fenêtre HTML pour saisir les montants
// Fonction qui ouvre le formulaire HTML
function Quantite_CRYPTO() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CRYPTO");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée CRYPTO introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs (noms des crypto)
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("CRYPTO_quantite");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation quantite");
}

// Fonction appelée depuis le formulaire HTML pour mettre à jour "Total achat"
function appliquer_quantite_CRYPTO(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CRYPTO");
  if (!plage) throw new Error("Plage CRYPTO introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Quantite");

  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur]; // garde la valeur initiale
    var totalActuel = valeurs[i][colTotal] || 0; // récupère le total actuel ou 0
    var item = data.find(d => d.nom === nom);

    if (item && item.montant != null) {
      // Additionne le montant du formulaire au total existant
      majColonne.push([totalActuel + item.montant]);
    } else {
      // garde l’existant si pas de nouvelle valeur
      majColonne.push([totalActuel]);
    }
  }

  // Écriture uniquement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}
