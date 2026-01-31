const { test, expect } = require('@playwright/test');
const { translate } = require('./utils');

// Full list of positive test cases (1 → 24)
const positiveCases = [
  { id: 'Pos_Fun_0001', text: 'mama gedhara yanavaa' },
  { id: 'Pos_Fun_0002', text: 'suba raathriyak veevaa !' },
  { id: 'Pos_Fun_0003', text: 'adee ban adha mata hoDHAtama saniipa naehae.ee nisaa mata adha office enna vennee naehae. uBAta puLuvandha mata podi help ekak karanna. I have some documents in my cupboard second drawer, adee ban puLuvan nam ee documents tika bosta handover karanna puLuvandha ?' },
  { id: 'Pos_Fun_0004', text: 'mata dhaen nam maara badaginnak dhaenenne.' },
  { id: 'Pos_Fun_0005', text: 'vahaama ooka ayin karanna.' },
  { id: 'Pos_Fun_0006', text: 'dhaen class ekata yannayi yannee aevillaa ee gaena kathaa karannam.' },
  { id: 'Pos_Fun_0007', text: 'oyaa application eka dhaanavaanam man yanavaa.' },
  { id: 'Pos_Fun_0008', text: 'man kochchara try karath mata eeka theerennee naehae nee.' },
  { id: 'Pos_Fun_0009', text: 'karuNaakara obagee dhurakaThanaya visanDhi kara gaeniimata haekidha ?' },
  { id: 'Pos_Fun_0010', text: 'anee ban vikaara naethuva hitapan.' },
  { id: 'Pos_Fun_0011', text: 'mama 2022 dhii A/L exam kaLaa.' },
  { id: 'Pos_Fun_0012', text: 'api iiLaGA maase trip ekak yamu.' },
  { id: 'Pos_Fun_0013', text: 'dhaennammatameedigreeyaaethivelaathiyenne' },
  { id: 'Pos_Fun_0014', text: 'godak godak thnx for the compliments.' },
  { id: 'Pos_Fun_0015', text: 'mata mathaka vidhiyata email ekak aevilla thibuNaa. eeke thiyena link eken zoom meeting ekata join venna ooni.' },
  { id: 'Pos_Fun_0016', text: 'havas vena kota kandy valata enna puLuvan vunoth heta udheeta mama koLaBA enavaa.' },
  { id: 'Pos_Fun_0017', text: 'magee NIC eka kohedha kiyalaa mata mathaka naehae nee.' },
  { id: 'Pos_Fun_0018', text: 'oyaagee ammata dhaen hoDHAyidha?' },
  { id: 'Pos_Fun_0019', text: 'mata oyaata Rs.5800 gaanak dhenna thiyenavaa.' },
  { id: 'Pos_Fun_0020', text: 'meeting eka 7.30 AM patan gannavaa.' },
  { id: 'Pos_Fun_0021', text: 'mama kanna yannee oyaa enavadha ?' },
  { id: 'Pos_Fun_0022', text: 'magee miitin eka ivarayi. oyaata kiiyatadha thiyenne ?' },
  { id: 'Pos_Fun_0023', text: 'ela machan eeka maru !' },
  { id: 'Pos_Fun_0024', text: 'maartin vikramasinhayan visin 1947 dhii rachitha "madol dhuuva" yanu 1890 gaNanvala dhakuNu lankaavee pasubima karagath janapriya Lamaa haa yovun navakathaavaki. upaali ginivaellee saha jinnaa nam ohugee mithuraa paaLu dhuupathaka (madol dhuuvee) svaaDhiinava jiivath viimata gannaa uthsaahaya saha ovungee dhaGAkaara thraasajanaka athdhaekiim mehi aethuLath vee. meya svaaDhiinathvaya, nirBhiithakama saha pariNathaBhaavaya varDhanaya karagaeniima theemaa karagath' }
];

// Generate tests dynamically
for (const testCase of positiveCases) {
  test(
    `${testCase.id} – Translate: ${testCase.text.slice(0, 30)}...`,
    async ({ page }) => {
      await page.goto('https://swifttranslator.com');
      const output = await translate(page, testCase.text);
      expect(output.length).toBeGreaterThan(0);
    },
    { timeout: 60000 } // 60s timeout
  );
}
