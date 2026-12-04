# To Play List (JS Kirjasto Versio)

**Tekijä: Jere Peltonen**

## Projektisuunnitelma

### Projektin idea

Viimeiseksi projektiksi oli ideoita, mutta lopulta päätin valiti ensimmäisen projektin ja muokata sitä että se käyttää JS kirjastoja, Jquery scripteissä ja Bootstrap tyyleissä.

### Suunnitellut toiminnot

- Pystyy lisäämään taulukkoon pelin
- Pelin voi poistaa taulukosta
- Pelin voi merkata pelatuksi jolloin line-through lisätään tekstin päälle.
- Sivu toimii kaikilla laitteitta esimerkiksi puhelimella.

## Verkkolinkit

- **Julkaistu sovellus:** [To Play List (JS Library Versio)](https://jerejpeltonen21.github.io/Projekti_3/)
- **GitHub-repositorio:** [Projekti_3](https://github.com/JereJPeltonen21/Projekti_3)
- **Projektin videoesittely:** [Projekti 3 esitys](https://youtu.be/8pggvhOwBIw)

## Tietoja sovelluksesta

**[To Play List]** on verkkosovellus, jolla voi lisätä listalle pelejä, pelit voi joko merkata pelatuksi tai poistaa listalta.
Isoin ero verrattuna ensimmäiseen versioon on että scripti on tehty Jsquerry ja Tyylit Bootstrappilla.

## Teknologiat

- HTML – sivun rakenne
- CSS/Bootstrap – ulkoasu ja asettelu
- JavaScript/Jquery – toiminnallisuus, DOM-skriptaus ja lomakkeiden validointi

## Sovelluksen käyttö

Kirjoita lyhyet käyttöohjeet sovellukselle.

1. Avaa julkaistu sovellus yllä olevasta linkistä.
2. Täytä lomakkeen kenttä.
3. Lisää, poista tai merkitse kohteita tehdyiksi.

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa tämä repositorio omalle koneellesi.
2. Avaa projektikansio.
3. Avaa `index.html` selaimessa.

## Kuvakaappaus

![Kuvakaappaus sovelluksesta](ToPlayListJSLibbary.png)

## Tunnetut virheet / puutteet

Sovelluksesta puuttuu localstorage jonka avulla sovellus tallentaa käyttäjän lisäämät tiedot ja säilyy vaikka sivun sammuttaa tai päivittää.

## Oma arvio ja oppimisen reflektointi

- Missä onnistuin?
  - Sanoisin että onnistuin tekemään sivusto hyvin mielyttävän tyyleillä ja hyvin simppelin.

- Mikä oli haastavaa?
  - Aikataulu, olisi kiva päästä tekemään parissa päivässä rauhassa mutta kun tän hetkinen palautus päivä on pysyvä ja ei voi silloin palauttaa niin piti äkkiä saada ainakin minimi asiat tästä tehtyä.
- Mitä parantaisin, jos aikaa olisi enemmän?
  - Ei tule mieleen asioita nykyisiä ominaisuuksia voisi parantaa.
- Mitä opin HTML:stä, CSS:stä, JavaScriptistä ja DOM-skriptauksesta?
  - Pääsin tässä kunnolla oppimaan Jquery ja muuttamalla normaali DOM scripti siihen muotoon oli kiinnostavaa tehdä, ja boostrap teki sivusta mobiili käytettävän ilman että tarvitsisi lisätä ylimääräisiä tyylejä sitä varten.
- Mitä lisäisin, jos aikaa olisi enemmän?
  - Lisäisin API ominaisuuksia, esimerkiksi kun kirjoittaa pelin nimen niin tulee taulukko jossa näytetään 10 peliä jotka ovat saman nimisiä kuin syöte josta voi sitten valita.
  - Localstorage jotta sivun sisältö tallentuu ja ei tarvitse jokainen kerta kirjoittaa asioita uudestaan.

- Oma arvio projektista: **9/10 pistettä**
  - Sain käytettyä Jquery ja Bootstrappia, en saanut ajalla mitä oli jäljellä tehtyä API hommia AXIOS avulla, niin sen takia arvioisin tän projektin 8-9.

## Lähteet ja kiitokset

- [Youtube](https://www.youtube.com/)
  - Poistaa scroll baarin koska sivulla käytän 100vh kokoa jotta sain koko DIV keskitettyä
  - https://www.youtube.com/watch?v=MdShLzuH7Go

- [Bootstrap.build](https://bootstrap.build/)
  - Kuinka keskittää DIV bootstrappissa
  - https://bootstrap.build/guides/center-a-div-bootstrap/

- [getbootstrap](https://getbootstrap.com/)
  - Värit
  - https://getbootstrap.com/docs/4.0/utilities/colors/

  - Dokumentaatio
  - https://getbootstrap.com/docs/5.3/getting-started/introduction/

- [w3school](https://www.w3schools.com/)
  - Jquery ohjeet
  - https://www.w3schools.com/jquery/default.asp


- Käytetty tekoälytyökalu: ChatGPT
  - Miten työkalua käytettiin: Käytin Bootstrappin kanssa apuna ja parin Jquery ongelman kanssa apuna.


## Lisenssi

Tämä projekti on lisensoitu MIT-lisenssillä.

Lisätietoa lisenssin lisäämisestä GitHub-projektiin:
https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository