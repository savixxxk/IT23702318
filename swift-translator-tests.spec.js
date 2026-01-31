const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};


//  Singlish → Sinhala Test Cases


const TEST_DATA = {
  positive: [
    {
      tcId: 'Pos_Fun_0001',
      name: 'Convert a simple statement',
      input: 'mama potha kiyavanavaa',
      expected: 'මම පොත කියවනවා',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0002',
      name: 'Convert a basic daily request',
      input: 'api tea bonavaa',
      expected: 'අපි tea බොනවා',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0003',
      name: 'Convert compound sentence',
      input: 'mama vaeda ivarayi, passe gedhara yanavaa',
      expected: 'මම වැඩ ඉවරයි, පස්සෙ ගෙදර යනවා',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0004',
      name: 'Mixed Singlish compound input',
      input: 'api bus eka aragena office ekata giyaa',
      expected: 'අපි bus එක අරගෙන office එකට ගියා',
      category: 'Mixed Singlish + English',
      grammar: 'Compound sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0005',
      name: 'Convert a complex conditional sentence',
      input: 'oyaa kivvoth mama ahagena innavaa',
      expected: 'ඔයා කිව්වොත් මම අහගෙන ඉන්නවා',
      category: 'Greeting / request / response',
      grammar: 'Complex sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0006',
      name: 'Cause–effect sentence',
      input: 'traffic thibbath, api veelaavata aavaa',
      expected: 'traffic තිබ්බත්, අපි වේලාවට ආවා',
      category: 'Mixed Singlish + English',
      grammar: 'Complex sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0007',
      name: 'Convert question form',
      input: 'oyaa adha vaeda karanavadha?',
      expected: 'ඔයා අද වැඩ කරනවද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0008',
      name: 'Location-based question',
      input: 'mee bus eka Kandy yanavadha?',
      expected: 'මේ bus එක Kandy යනවද?',
      category: 'Names / places / common English words',
      grammar: 'Interrogative',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0009',
      name: 'Convert command instruction',
      input: 'mee vidhihakata karanna',
      expected: 'මේ විදිහකට කරන්න',
      category: 'Daily language usage',
      grammar: 'Imperative',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0010',
      name: 'Convert search command',
      input: 'eeka hoyalaa balanna',
      expected: 'ඒක හොයලා බලන්න',
      category: 'Daily language usage',
      grammar: 'Imperative',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0011',
      name: 'Negative sentence forms',
      input: 'mama adha enne naehae',
      expected: 'මම අද එන්නෙ නැහැ',
      category: 'Daily language usage',
      grammar: 'Negation',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0012',
      name: 'Convert past action',
      input: 'api eka hariyata kalaa',
      expected: 'අපි එක හරියට කලා',
      category: 'Daily language usage',
      grammar: 'Past tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0013',
      name: 'Polite request phrasing',
      input: 'karuNaakaralaa eka mata kiyanna',
      expected: 'කරුණාකරලා එක මට කියන්න',
      category: 'Greeting / request / response',
      grammar: 'Imperative',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0014',
      name: 'Apology statement',
      input: 'samaavenna, adha late vunaa',
      expected: 'සමාවෙන්න, අද late වුනා',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0015',
      name: 'Emotional expression',
      input: 'mata hari sathutuyi',
      expected: 'මට හරි සතුටුයි',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0016',
      name: 'Weather statement',
      input: 'adha godak vaessa',
      expected: 'අද ගොඩක් වැස්ස',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0017',
      name: 'Technical term usage',
      input: 'WiFi eka adha vaeda naehae',
      expected: 'WiFi එක අද වැඩ නැහැ',
      category: 'Mixed Singlish + English',
      grammar: 'Negation',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0018',
      name: 'Social media reference',
      input: 'LinkedIn profile eka update kalaa',
      expected: 'LinkedIn profile එක update කලා',
      category: 'Mixed Singlish + English',
      grammar: 'Past tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0019',
      name: 'Joined word handling',
      input: 'oyaaenavadha?',
      expected: 'ඔයාඑනවද?',
      category: 'Typographical error handling',
      grammar: 'Interrogative',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0020',
      name: 'Plural usage and included with a suggestion request',
      input: 'api okkoma enavaa, oyaatath enna puluvannam hodhayi kiyala officer kiyanna kivvaa',
      expected: 'අපි ඔක්කොම එනවා, ඔයාටත් එන්න පුලුවන්නම් හොදයි කියල officer කියන්න කිව්වා',
      category: 'Mixed Singlish + English',
      grammar: 'Plural form',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0021',
      name: 'Sentence including English words with punctuation marks',
      input: 'adha mama gedhara idhan vaeda karannee (oyaava inform karanna kivvaa)',
      expected: 'අද මම ගෙදර ඉදන් වැඩ කරන්නේ (ඔයාව inform කරන්න කිව්වා)',
      category: 'Greeting / request / response',
      grammar: 'Compound sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0022',
      name: 'A daily question regarding market prices of a product',
      input: 'kohomadha adha oyaalagee apple gediyaka price eka? kalin nam gaththe Rs.10.00 ta',
      expected: 'කොහොමද අද ඔයාලගේ apple ගෙඩියක price එක? කලින් නම් ගත්තෙ Rs.10.00 ට',
      category: 'Mixed Singlish + English',
      grammar: 'Interrogative',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0023',
      name: 'Slang phrasing used sentence',
      input: 'machan adha campus enavadha? mama nam enavaa',
      expected: 'මචන් අද campus එනවද? මම නම් එනවා',
      category: 'Slang / informal language',
      grammar: 'Interrogative + compound',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0024',
      name: 'Paragraph style sentence with shorten typos',
      input: 'adha vunu situation ekata mata harima kanagatuyi.eth mama uparima try karanava mata puluvan uparima haemadheyakma eya venuven karanna. sorry.',
      expected: 'අද වුනු situation එකට මට හරිම කනගටුයි.එත් මම උපරිම try කරනව මට පුලුවන් උපරිම හැමදෙයක්ම එය වෙනුවෙන් කරන්න. sorry.',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0025',
      name: 'Convert a short request + repeated words used for emphasizing',
      input: 'api eka chuttak balamu, system eka load venne tika tika',
      expected: 'අපි එක චුට්ටක් බලමු, system එක load වෙන්නෙ ටික ටික',
      category: 'Greeting / request / response',
      grammar: 'Compound sentence',
      length: 'M'
    },
  ],

  negative: [
    {
      tcId: 'Neg_Fun_0001',
      name: 'Excessive character repetition',
      input: 'mama gedhara yanavaaaaaaaa',
      expected: 'මම ගෙදර යනවා',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0002',
      name: 'Special characters disrupt parsing',
      input: 'mama@@@gedhara',
      expected: 'මම ගෙදර',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0003',
      name: 'Sentence with hashtag input',
      input: 'mama gedhara yanavaa #goinghome',
      expected: 'මම ගෙදර යනවා',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0004',
      name: 'Not correctly converted words with punctuation',
      input: '!!! oyata kohomadha ??? man hodhin',
      expected: '!!! ඔයට කොහොමද ??? මම හොදින්',
      category: 'Punctuation / numbers',
      grammar: 'Interrogative',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0005',
      name: 'Heavy spelling distortion',
      input: 'mamage dharay anav a',
      expected: 'මමගෙ දරය් අනව් යනවා', 
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0006',
      name: 'Invalid date format',
      input: '2115-15-45 mama enavaa',
      expected: 'මම එනවා',  
      category: 'Dates / error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0007',
      name: 'Invalid / unsupported diacritic combos',
      input: 'zzzwwwxxxccc vvvbbb nnnmmm kkklll',
      expected: '',  
      category: 'Typographical error handling',
      grammar: 'N/A',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0008',
      name: 'Long paragraph input',
      input: 'athiithayee minissu visin karana ladha viviDha viviDha nirmaaNa atharin sheeSha vuu vaedhagath dheeval puravasthu lesa hadhunvayi. anuraDhapura, poLLonnaruva vaeni ithihasaya pirunu puraNa nagara vala aethi dhagaeb, vaev saha kaetayam, apata itha vaedagathya.',
      expected: 'අතීතයේ මිනිස්සු විසින් කරන ලද විවිධ විවිධ නිර්මාණ අතරින් ශේෂ වූ වැදගත් දේවල් පුරවස්තු ලෙස හදුන්වයි. අනුරාධපුර, පොළොන්නරුව වැනි ඉතිහාසය පිරුණු පුරාණ නගර වල ඇති දාගැබ්, වැව් සහ කැටයම්, අපට ඉතා වැදගත්ය.',
      category: 'Formatting / long text',
      grammar: 'Complex sentence',
      length: 'L'
    },
    {
      tcId: 'Neg_Fun_0009',
      name: 'Input with control characters (tab, newline, etc.)',
      input: 'mama\tgedara\n\nschool',
      expected: 'මම ගෙදර school',
      category: 'Robustness / control chars',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0010',
      name: 'Malformed currency format',
      input: 'Rs..1000',
      expected: 'රු. 1000',
      category: 'Currency / error handling',
      grammar: 'N/A',
      length: 'S'
    }
  ],

  ui: [
    {
      tcId: 'Pos_UI_0001',
      name: 'Long sentence real-time conversion without lag and special characters',
      input: 'api haemathissema hodha dheeval vitharak karamu!!',
      partialInput: 'api haemathissema',
      expectedFull: 'අපි හැමතිස්සෙම හොද දේවල් විතරක් කරමු!!',
      category: 'Usability flow',
      grammar: 'Simple sentence with punctuation',
      length: 'M'
    }
  ]
};


// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output !== undefined;
      },
      { timeout: 10000 }
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      
      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      
      // Wait for partial output
      await page.waitForTimeout(1500);
      
      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);
      
      // Complete typing
      await input.pressSequentially(TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length), { delay: 150 });
      
      // Wait for full translation
      await translator.waitForOutput();
      
      // Verify full translation
      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});
