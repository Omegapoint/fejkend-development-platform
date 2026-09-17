# Välkommen till Fejkend Development Platform!

Detta är en liten miljö som ämnar simulera hur det är att arbeta i FDP, i syfte att ge kursdeltagarna ett smakprov och lite erfarenhet i hur det är att bygga frontend på Swedbank.

Det slutliga målet för kursdeltagarna är att konstruera ett flöde i vilket en användare kan öppna ett konto på Banken.

## Del 1 - tabellen

Banken har ett designsystem som heter Mapleseed. Det finns dokumenterat med hjälp av ett ramverk som heter Storybook.

Uppgift 1: Lista ut hur man sätter igång Storybook och ta en titt på tabellen som finns beskriven där.

Uppgift 2: Skapa mockdata i form av en lista på konton. Varje kontoobjekt ska innehålla: kontonummer, saldo och namn.

Uppgift 3: Skapa en tabell i en sektion till vänster på hemsidan som visar upp kontouppgifter.

## Del 2 – API-kommunikation

Banken nyttjar [NgRX](https://ngrx.io/guide/store/walkthrough) för sin state-hantering. Detta används i sin tur för att standardisera API-anrop. Det finns i /api-mappen en _**effect**_ som lyssnar på en _**action**_. Den lyssnar på `AccountsActions.loadAccounts` och gör en dispatch på en `AccountsActions.loadAccountsSuccess` som har med sig all kontodata.

Uppgift 4: Skapa en NgRX-store som innehåller hårdkodad kontodata. Alltså, flytta mockdatan från uppgift 2 till ett initial state i en NgRX-store. Använd en _**selector**_ för att hämta datan från NgRX-store.

Uppgift 5: Skapa en _**reducer**_ som lägger in kontouppgifter i store och låt den lyssna på `AccountsActions.loadAccountsSuccess`, vars payload den nyttjar för att lägga in kontodata i store. Lägg till en dispatch av `AccountsActions.loadAccounts` så att den körs när tabellkomponenten skapas.

## Del 3 – Wizard

Banken vill att man inte bara ska kunna granska kontodata, utan man ska också kunna öppna nya konton!

Uppgift 6: Skapa ett användarflöde med hjälp av en wizard för att öppna ett nytt konto. Steg 1 ska låta användaren välja namn på kontot. Steg 2 ska presentera en förhandsvisning av kontots slumpade kontonummer och dess namn. Steg 3 ska vara en sida som visar hur det gick.

Uppgift 7: Gör så att kontolistan uppdateras när man har lyckats öppna ett nytt konto med hjälp av en _**effect**_.
