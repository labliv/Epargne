// CTO
// Prix de revient
// Ouvre la fenêtre HTML pour saisir les montants
function Montant_CTO() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CTO");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée CTO introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("CTO_montant");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation prix achat");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_montant_CTO(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CTO");
  if (!plage) throw new Error("Plage CTO introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Prix achat");

  // On va stocker uniquement les nouvelles valeurs de la colonne "Prix achat"
  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);

    if (item) {
      majColonne.push([item.montant]); // remplace
    } else {
      majColonne.push([valeurs[i][colTotal]]); // garde l’existant
    }
  }

  // On écrit seulement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}

// QUANTITE
// Ouvre la fenêtre HTML pour saisir les montants
function Quantite_CTO() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CTO");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée CTO introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("CTO_quantite");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation quantité");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_quantite_CTO(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CTO");
  if (!plage) throw new Error("Plage CTO introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colQuantite = entetes.indexOf("Quantité");

  // On prépare uniquement les nouvelles valeurs pour la colonne Quantité
  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);

    if (item) {
      majColonne.push([item.montant]); // remplace directement
    } else {
      majColonne.push([valeurs[i][colQuantite]]); // garde l’existant
    }
  }

  // On écrit uniquement dans la colonne Quantité
  var plageColonne = plage.offset(1, colQuantite, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}
