# SACS - (Smart Access Control Simulator)

**Namn:** *Anders*  
**Uppdragsgivare:**  *-*  
**Repo/demo:** *https://github.com/Andoorz/SACS.git*

> Den här mallen är din projektplan, din dokumentation och det du lämnar in. Fyll i Om projektet, Avgränsning och Planering först och stäm av med handledaren innan du börjar bygga. Fyll i resten under arbetets gång. Lägg filen i repot som README. Ta bort frågorna innan inlämning.

## Om projektet

Smart Access Control Simulator är en webbaserad applikation som simulerar ett modernt system för digital passérkontroll. Systemet består av ett administrationsgränssnitt där användare och åtkomstbehörigheter hanteras, en backend som ansvarar för behörighetskontroll och loggning samt en virtuell låsenhet som simulerar fysisk åtkomst.

Projektet ska demonstrera hur ett sådant system kan hantera digitala behörigheter, upplåsningsförsök och kommunikation mellan centrala system och uppkopplade eller frånkopplade låsenheter.

Projektet utforskar hur digital passérkontroll kan hanteras på ett strukturerat och användarvänligt sätt. Målgruppen är administratörer som behöver hantera användare, dörrar och åtkomstbehörigheter.

## Avgränsning

**Funktioner som ska finnas**

- Administratörer ska kunna skapa, visa och hantera användare.
- Systemet ska kunna representera virtuella lås och dörrar.
- Administratörer ska kunna tilldela och återkalla åtkomstbehörigheter.
- Behörigheter ska kunna begränsas till specifika dörrar och tidsperioder.
- En användare ska kunna genomföra ett simulerat upplåsningsförsök.
- Systemet ska kontrollera om användaren har giltig behörighet innan dörren låses upp.
- Alla upplåsningsförsök ska registreras i en händelselogg.
- Den virtuella låsenheten ska kunna simuleras som frånkopplad och senare synkronisera lokalt köade händelser.

**Funktioner som är önskvärda**

- Visa låsens status, exempelvis uppkopplad, frånkopplad och batterinivå.
- Ett tydligt och responsivt administrationsgränssnitt.
- Möjlighet att filtrera och söka i händelseloggen.
- Tester av viktiga funktioner i både frontend och backend.
- Möjlighet att starta hela applikationen med Docker Compose.


**Ingår inte i projektet**  

- Kommunikation med fysiska lås eller annan fysisk hårdvara.
- Integration med verkliga passersystem.
- Produktion av riktiga digitala nycklar för kommersiell användning.
- Avancerad molninfrastruktur eller produktionsdrift.
- Rekonstruktion av ASSA ABLOY:s interna system eller tekniska lösningar.

**Testning**

Lösningen testas genom automatiserade tester och manuella scenarier. Exempelvis ska en användare med giltig behörighet kunna låsa upp en dörr, medan en användare utan giltig behörighet nekas åtkomst. Även tidsbegränsade behörigheter, frånkopplade lås och synkronisering av händelseloggar ska testas.

## Planering och arbetssätt
React och TypeScript får störst fokus, eftersom jag vill förbereda inför LIA.

**Arbetssätt**  
Projektet genomförs som ett individuellt utvecklingsprojekt med Kanban som arbetsmetod. Arbetet delas upp i mindre uppgifter som organiseras i tre kategorier: Att göra, Pågående och Klart.  

Arbetet planeras i veckovisa delmål. Vid slutet av varje vecka utvärderas resultatet och kommande arbetsuppgifter prioriteras.  

Kanban passar projektet eftersom det ger en tydlig överblick över arbetsflödet, gör det enkelt att prioritera uppgifter och ger flexibilitet att hantera tekniska utmaningar under utvecklingen.



| Vecka | Delmål |
| --- | --- |
| 1 | React-grunder, TypeScript och statisk dashboard |
| 2 | Routing, formulär, komponentkommunikation och API-anrop |
| 3 | Spring Boot-backend, databas och virtuell låsenhet |
| 4 | Integration, tester, Docker och dokumentation |

*Vecka 1 - React och TypeScript*
- Repetera grunderna i React och TypeScript.
- Arbeta med komponenter, props, state, hooks och formulär.
- Skapa den första versionen av administrationsgränssnittet.

*Vecka 2 - Frontend och API-kommunikation*
- Implementera navigering mellan vyer.
- Arbeta med formulär, validering och delad state.
- Lära sig hantera REST-anrop och API-svar.
- Förbereda frontend för integration med backend.

*Vecka 3 - Backend och systemfunktionalitet*
- Bygga ett REST API med Spring Boot.
- Implementera databas och behörighetshantering.
- Utveckla den virtuella låsenheten.
- Implementera upplåsningsförsök och händelseloggning.

*Vecka 4 - Integration och färdigställande*
- Integrera frontend och backend.
- Implementera och köra teste.
- Förbättra felhantering och användarupplevelse.
- Förbereda Docker-konfiguration.
- Färdigställa dokumentation och demonstration.

**AI-verktyg**  
AI-verktyg används som stöd för inlärning, felsökning, idéutveckling och teknisk problemlösning.  
AI-genererad kod granskas och förstås innan den inkluderas i projektet. Viktiga tekniska beslut och lösningar dokumenteras.

## Teknik och arkitektur
- Vilka tekniker använde du, och varför valde du just dem?
- Hur hänger delarna ihop? En enkel figur hjälper.
- Vilka delar var svårast, och hur löste du dem?

## Kom igång
- Vad behövs för att köra projektet?
- Hur installerar och startar man det, steg för steg?

## Resultat
- Vad blev klart, jämfört med avgränsningen?
- Vad blev inte klart, och varför?

## Reflektion
- Vad gick bra och vad gick mindre bra?
- Vad skulle du göra annorlunda nästa gång?
- Ge konkreta exempel: vad hände, varför, och vad tar du med dig?

## Källor
- Dokumentation, guider och annat du har använt.

## Logg
| Datum | Vad jag gjorde | Problem eller beslut |
| --- | --- | --- |
| | | |
