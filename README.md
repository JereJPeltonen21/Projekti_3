# To Play List (JS Kirjasto Versio)

**Tekijä: Jere Peltonen**

## Projektisuunnitelma

### Projektin idea

Valitsin projekti ideaksi tehdä To do list sivun, mutta tekee sen pelaajille jotka pystyvät merkkaamaan mitä pelejä on pelannut.

### Suunnitellut toiminnot

- Pystyy lisäämään taulukkoon pelin
- Pelin voi poistaa taulukosta
- Pelin voi merkata pelatuksi jolloin line-through lisätään tekstin päälle.
- Sivu tallentaa käyttäjän sisällön localstoragen avulla?

## Verkkolinkit

- **Julkaistu sovellus:** [To Play List](https://jerejpeltonen21.github.io/Projekti_1_DOM_Skriptaus/)
- **GitHub-repositorio:** [Projekti_1_DOM_Skriptaus](https://github.com/JereJPeltonen21/Projekti_1_DOM_Skriptaus)
- **Projektin videoesittely:** [To Play List Projekti esitys](https://youtu.be/opJXUjfQ5bg)

## Tietoja sovelluksesta

**[To Play List]** on verkkosovellus, jolla voi lisätä listalle pelejä, pelit voi joko merkata pelatuksi tai poistaa listalta.

## Teknologiat

- HTML – sivun rakenne
- CSS/Bootstrap – ulkoasu ja asettelu
- JavaScript/Jquery – toiminnallisuus, DOM-skriptaus ja lomakkeiden validointi

## Sovelluksen käyttö

Kirjoita lyhyet käyttöohjeet sovellukselle.

1. Avaa julkaistu sovellus yllä olevasta linkistä.
2. Täytä lomakkeen kenttä.
3. Lisää, poista tai merkitse kohteita tehdyiksi.
4. Päivitä sivu ja tarkista, säilyvätkö tiedot selaimessa, jos käytit localStoragea?

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa tämä repositorio omalle koneellesi.
2. Avaa projektikansio.
3. Avaa `index.html` selaimessa.

## Kuvakaappaus

![Kuvakaappaus sovelluksesta](ToPlayList.png)

## Tunnetut virheet / puutteet

Tällä hetkellä kun kirjoitan tän, sovelluksesta puuttuu localstorage jonka avulla sovellus tallentaa käyttäjän lisäämät tiedot ja säilyy vaikka sivun sammuttaa tai päivittää, jos localstorage on saatu lisättyä niin tämä teksti poistetaan.

**Ei tunnettuja virheitä.**

## Oma arvio ja oppimisen reflektointi

- Missä onnistuin?
  - Sanoisin että onnistuin tekemään sivusto hyvin mielyttävän tyyleillä ja hyvin simppelin.

- Mikä oli haastavaa?
  - Isoin haaste mitä tuli oli saada validator toimimaan, jos lomakkeeseen kirjoitti tyhjää niin se joskus lähetti tyhjän rivin taulukkoon tai laittoi viestin että kirjoita jotain noin 2-3 klikkauksen jälkeen, lopulta insinööri kaveri löysi ratkaisun ja auttoi sen lisäämisessä.
- Mitä parantaisin, jos aikaa olisi enemmän?
  -
- Mitä opin HTML:stä, CSS:stä, JavaScriptistä ja DOM-skriptauksesta?
  - Pääsin tässä kunnolla oppimaan Jquery ja muuttamalla normaali DOM scripti siihen muotoon oli kiinnostavaa tehdä, ja boostrap teki sivusta mobiili käytettävän ilman että tarvitsisi lisätä ylimääräisiä tyylejä sitä varten.

- Mitä lisäisin, jos aikaa olisi enemmän?


- Oma arvio projektista: **9/10 pistettä**
  - Sain käytettyä Jquery ja Bootstrappia, en saanut ajalla mitä oli jäljellä tehtyä API hommia AXIOS avulla, niin sen takia arvioisin tän projektin 8-9.

## Lähteet ja kiitokset

## Lisenssi

Tämä projekti on lisensoitu MIT-lisenssillä.

Lisätietoa lisenssin lisäämisestä GitHub-projektiin:
https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository