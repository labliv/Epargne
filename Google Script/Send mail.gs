function Send_mail() {
  // Définition des variables d'initialisation
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Accueil");
  var chart_type = sheet.getCharts()[0];
  var chart_type2 = sheet.getCharts()[1];
  var blobA = chart_type.getAs('image/png');
  blobA.setName('graph_type.png');
  var blobB = chart_type2.getAs('image/png');
  blobB.setName('graph_secteur.png');


  // PEA
  var pea = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("PEA");
  var pos_pea = pea.getRange("C9").getValue();
  pos_pea = pos_pea.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});

  var pnl_pea = pea.getRange("F7").getValue();
  pnl_pea = pnl_pea.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});
  var pnlPeaColor = pea.getRange("F7").getFontColor();

  var pnl_pour_pea = pea.getRange("F8").getValue();
  pnl_pour_pea = (pnl_pour_pea * 100).toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2}) + " %";
  var pnlpourPeaColor = pea.getRange("F8").getFontColor();

  // CTO
  var cto = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("CTO");
  var pos_cto = cto.getRange("C9").getValue();
  pos_cto = pos_cto.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});

  var pnl_cto = cto.getRange("F7").getValue();
  pnl_cto = pnl_cto.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});
  var pnlCTOColor = cto.getRange("F7").getFontColor();

  var pnl_pour_cto = cto.getRange("F8").getValue();
  pnl_pour_cto = (pnl_pour_cto * 100).toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2}) + " %";
  var pnlpourCTOColor = cto.getRange("F8").getFontColor();

  // PEE
  var pee = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("PEE");
  var pos_pee = pee.getRange("C9").getValue();
  pos_pee = pos_pee.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});

  var pnl_pee = pee.getRange("F7").getValue();
  pnl_pee = pnl_pee.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});
  var pnlPeeColor = pee.getRange("F7").getFontColor();

  var pnl_pour_pee = pee.getRange("F8").getValue();
  pnl_pour_pee = (pnl_pour_pee * 100).toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2}) + " %";
  var pnlpourPeeColor = pee.getRange("F8").getFontColor();

// CRYPTO
  var crypto = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("CRYPTO");
  var pos_crypto = crypto.getRange("C9").getValue();
  pos_crypto = pos_crypto.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});

  var pnl_crypto = crypto.getRange("F7").getValue();
  pnl_crypto= pnl_crypto.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});
  var pnlCryptoColor = crypto.getRange("F7").getFontColor();

  var pnl_pour_crypto = crypto.getRange("F8").getValue();
  pnl_pour_crypto = (pnl_pour_crypto * 100).toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2}) + " %";
  var pnlpourCryptoColor = crypto.getRange("F8").getFontColor();

// OR
  var or = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("OR");
  var pos_or = or.getRange("C9").getValue();
  pos_or = pos_or.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});

  var pnl_or = or.getRange("F7").getValue();
  pnl_or= pnl_or.toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});
  var pnlOrColor = or.getRange("F7").getFontColor();

  var pnl_pour_or = or.getRange("F8").getValue();
  pnl_pour_or = (pnl_pour_or * 100).toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2}) + " %";
  var pnlpourOrColor = or.getRange("F8").getFontColor();

  var subject = "Épargne - Bilan au " + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "dd/MM/yyyy");

  // Version HTML
  var bodyHtml =
    "<h2>📈 Suivi journalier de mon épargne</h2>" +
    "<p><b>PEA :</b><br>" +
      "💎 Positions : <b>" + pos_pea + "</b> €<br>" +
      "💶 PnL latente : <span style='color:" + pnlPeaColor + ";'><b>" + pnl_pea + "</b> €</span><br>" +
      "📊 PnL % : <span style='color:" + pnlpourPeaColor + ";'><b>" + pnl_pour_pea + "</b></span></p>" +

    "<p><b>CTO :</b><br>" +
      "💎 Positions : <b>" + pos_cto + "</b> €<br>" +
      "💶 PnL latente : <span style='color:" + pnlCTOColor + ";'><b>" + pnl_cto + "</b> €</span><br>" +
      "📊 PnL % : <span style='color:" + pnlpourCTOColor + ";'><b>" + pnl_pour_cto + "</b></span></p>" +

    "<p><b>PEE :</b><br>" +
      "💎 Positions : <b>" + pos_pee + "</b> €<br>" +
      "💶 PnL latente : <span style='color:" + pnlPeeColor + ";'><b>" + pnl_pee + "</b> €</span><br>" +
      "📊 PnL % : <span style='color:" + pnlpourPeeColor + ";'><b>" + pnl_pour_pee + "</b></span></p>" +

    "<p><b>CRYPTO :</b><br>" +
      "💎 Positions : <b>" + pos_crypto + "</b> €<br>" +
      "💶 PnL latente : <span style='color:" + pnlCryptoColor + ";'><b>" + pnl_crypto + "</b> €</span><br>" +
      "📊 PnL % : <span style='color:" + pnlpourCryptoColor + ";'><b>" + pnl_pour_crypto + "</b></span></p>" +

    "<p><b>OR :</b><br>" +
      "💎 Positions : <b>" + pos_or + "</b> €<br>" +
      "💶 PnL latente : <span style='color:" + pnlOrColor + ";'><b>" + pnl_or + "</b> €</span><br>" +
      "📊 PnL % : <span style='color:" + pnlpourOrColor + ";'><b>" + pnl_pour_or + "</b></span></p>" +

    '<img src="cid:chart1">' + '<img src="cid:chart2">';
    

  MailApp.sendEmail({
    to: "clem.blivet56@gmail.com",
    subject: subject,
    htmlBody: bodyHtml,
    inlineImages: { chart1: blobA, chart2: blobB },
    name: "labliv's bot"  // doit être un alias validé dans Gmail

  });
}
