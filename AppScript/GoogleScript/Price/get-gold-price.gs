function GetGoldData() {
  try {
    const url = "https://www.achat-or-et-argent.fr/or/cours-de-l-or";
    const response = UrlFetchApp.fetch(url);
    const html = response.getContentText();

    // Convertit une chaîne en nombre, même si séparateurs "non standards"
    function toNumber(str) {
      if (!str) return null;
      return parseFloat(
        String(str)
          .replace(/&nbsp;|&#160;|&thinsp;|&#8239;/g, '')       // entités HTML
          .replace(/[\u00A0\u202F\u2009\u2007\u2002-\u2006]/g, '') // espaces insécables variés
          .replace(/[−–—]/g, '-')                               // tirets divers
          .replace(/\s/g, '')                                   // espaces simples
          .replace(',', '.')                                    // virgule → point
      );
    }

    function parseCardBlock(cardHtml) {
      const nameMatch = cardHtml.match(/<img[^>]+alt="([^"]+)"/i);
      const name = nameMatch ? nameMatch[1].trim() : "Inconnu";

      const cotationMatch = cardHtml.match(/Cotation FR[\s\S]*?<div[^>]*>([\d\s.,&nbsp;&#160;&#8239;\u00A0\u202F-]+) €<\/div>/i);
      const cotationFR = toNumber(cotationMatch && cotationMatch[1]);

      // 🔥 regex plus tolérante pour Prime
      const primeMatch = cardHtml.match(/Prime[\s\S]*?<div[^>]*>([\d\s.,&nbsp;&#160;&#8239;\u00A0\u202F-]+) %<\/div>/i);
      const primeRaw = primeMatch && primeMatch[1];
      const prime = primeRaw ? toNumber(primeRaw) / 100 : null;

      if (!primeRaw) {
        Logger.log("Pas de prime trouvée pour : " + name);
      }

      const buyMatch = cardHtml.match(
      /Vous achetez[\s\S]*?([\d][\d\s.,&nbsp;  \u00A0\u202F]*)\s*€/i
      );
      const buyPrice = toNumber(buyMatch && buyMatch[1]);

      const sellMatch = cardHtml.match(
        /Vous vendez[\s\S]*?([\d][\d\s.,&nbsp;  \u00A0\u202F]*)\s*€/i
      );
      const sellPrice = toNumber(sellMatch && sellMatch[1]);
      return [name, cotationFR, prime, buyPrice, sellPrice];
    }

    const cardBlocks = html.split('<div class="card">').slice(1);
    const results = cardBlocks.map(parseCardBlock);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName("Referentiel IDs") || ss.insertSheet("Referentiel IDs");
    const lastRow = sheet.getLastRow();
      if (lastRow >= 5) {
        sheet.getRange(5, 11, lastRow - 4, 5).clearContent();
      }


    sheet.getRange(4, 11, 1, 5).setValues([
      ["Dénomination", "Cotation FR (€)", "Prime (%)", "Vous Achetez", "Vous Vendez"]
    ]);
    sheet.getRange(5, 11, results.length, 5).setValues(results);

    // Formats
    sheet.getRange(5, 12, results.length).setNumberFormat("#,##0.00");
    sheet.getRange(5, 13, results.length).setNumberFormat("0.00%");
    sheet.getRange(5, 14, results.length).setNumberFormat("#,##0.00");
    sheet.getRange(5, 15, results.length).setNumberFormat("#,##0.00");

  } catch (e) {
    SpreadsheetApp.getUi().alert("Erreur : " + e.message);
  }
}
