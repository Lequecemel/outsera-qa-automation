require("dotenv").config();

const {
  BeforeAll,
  AfterAll,
  Before,
  After,
  setDefaultTimeout,
} = require("@cucumber/cucumber");

const { chromium } = require("playwright");

let browser;

setDefaultTimeout(30 * 1000);

// Abre o navegador uma única vez por execução
BeforeAll(async function () {
  browser = await chromium.launch({
    headless: process.env.HEADLESS !== "false",
  });
});

// Cria um contexto e uma página isolados para cada cenário
Before(async function () {
  this.browser = browser;
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

// Anexa screenshot ao relatório quando o cenário falha
After(async function (scenario) {
  if (scenario.result?.status === "FAILED" && this.page) {
    try {
      const screenshot = await this.page.screenshot({
        fullPage: true,
      });

      await this.attach(screenshot, "image/png");
    } catch (error) {
      console.error("Failed to capture screenshot:", error);
    }
  }

  if (this.context) {
    await this.context.close();
  }
});

// Fecha o navegador somente ao terminar toda a execução
AfterAll(async function () {
  if (browser) {
    await browser.close();
  }
});
