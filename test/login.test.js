import assert from 'node:assert';
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';

describe('Testes do Módulo de Login', function () {
    it('Deve permitir o login quando usar credenciais válidas', async () => {
        // Arrange (criar constantes com credenciais e mesnagens esperadas)
        const driver = await new Builder().forBrowser(Browser.FIREFOX).build();      
        await driver.get('https://quick-notes.club/');

        // Act (interagir com a aplicação fazendo o login)
        await driver.findElement(By.id('login-email')).sendKeys('jailson.matil@gmail.com');
        await driver.findElement(By.id('login-password')).sendKeys('Stud&nt1', Key.RETURN);


        // Assert (validar que o teste passou)
        await driver.wait(until.elementIsVisible(driver.findElement(By.id('user-name'))), 5000);
        const saudacao = await driver.findElement(By.id('user-name')).getText();
        assert.equal(saudacao, 'Hi, jailson')
        
    });
});