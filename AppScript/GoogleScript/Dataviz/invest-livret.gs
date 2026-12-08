// LIVRET A
// MONTANT
// Ouvre la fenêtre HTML pour saisir les montants
function Montant_Livret() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_livret");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée livret introuvable !");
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
  var template = HtmlService.createTemplateFromFile("Inv_LIVRET_mt");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation total montant");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_montant_livret(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_livret");
  if (!plage) throw new Error("Plage livret introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Montant ptf");

  // On va stocker uniquement les nouvelles valeurs de la colonne "Total achat"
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