Swift Translator Automation – Playwright Project

This Playwright project automates testing for "Swift Translator"(https://swifttranslator.com).  
It covers 'positive functional tests', 'negative functional tests', and 'UI real-time translation tests'.

---

Project Structure

D:\PROJECTS\Playwright Automation\
├─ tests\
│  ├─ positive.spec.js
│  ├─ negative.spec.js
│  ├─ ui.spec.js
├─ utils.js
├─ package.json
├─ playwright.config.js
├─ README.md



---

Setup Instructions

1. Clone the repository

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
 
2. Install dependencies

npm install
npx playwright install

Run All Tests

npx playwright test --headed

Run Specific Test File

    Positive tests only: npx playwright test tests/positive.spec.js --headed
    Negative tests only:npx playwright test tests/negative.spec.js --headed
    UI / real-time tests only:npx playwright test tests/ui.spec.js --headed

View Test Report
    npx playwright show-report

Test Cases Covered
| Test ID      | Description                | Example Input                                                       |
| ------------ | -------------------------- | ------------------------------------------------------------------- |
| Pos_Fun_0001 | Simple sentence conversion | mama gedhara yanavaa                                                |
| Pos_Fun_0002 | Application action         | oyaa application eka dhaanavaa                                      |
| Pos_Fun_0003 | Attempt sentence           | man kochchara try karath mata eeka theerennee naehae                |
| Pos_Fun_0004 | Request help               | karuNaakara obagee dhurakaThanaya visanDhi kara gaeniimata haekidha |
| Pos_Fun_0020 | Meeting start              | meeting eka 7.30 AM patan gannavaa                                  |
| Pos_Fun_0021 | Asking someone             | mama kanna yannee oyaa enavadha?                                    |
| Pos_Fun_0022 | End of meeting             | magee miitin eka ivarayi. oyaata kiiyatadha thiyenne?               |
| Pos_Fun_0023 | Friendly remark            | ela machan eeka maru!                                               |


Negative Functional Tests

| Test ID      | Description          | Example Input                                                     |
| ------------ | -------------------- | ----------------------------------------------------------------- |
| Neg_Fun_0001 | Missing words        | mamageharayanavaa                                                 |
| Neg_Fun_0002 | Invalid action       | wadak krnna hitenne na kammali                                    |
| Neg_Fun_0003 | Symbols only         | @@@@@@@@######                                                    |
| Neg_Fun_0004 | Emoji input          | mama adha udheema yanavaa 😊                                      |
| Neg_Fun_0005 | Numbers in sentence  | mama 234 gedhara yanavaa                                          |
| Neg_Fun_0006 | Multiple punctuation | mama!!! gedhara?? yanavaa!!!                                      |
| Neg_Fun_0007 | Extra spaces         | mama      adha      udheema           yanavaa                     |
| Neg_Fun_0008 | English sentence     | i don't know why those messages are somehow identified as invalid |
| Neg_Fun_0010 | Long text example    | j k rawling kiyanne harry potter katha poth liyapu …              |

UI / Real-time Tests

| Test ID     | Description             | Example Input               |
| ----------- | ----------------------- | --------------------------- |
| Pos_UI_0001 | Real-time output update | mama                        |
| Pos_UI_0002 | Short wait translation  | mama vinaadi pahakin enavaa |


