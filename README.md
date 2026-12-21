# INFART

**Corri, salta, scoreggia: mangia verdure, evita hamburger e buche.**

### [▶ Gioca ora sul web](https://imaginesoftware.it/infart-play/)

Gratis, nel browser, su smartphone, tablet e PC. Nessuna installazione, nessuna pubblicità, nessun tracciamento.

![Una corsa di INFART nella città astratta, tra verdure da raccogliere e hamburger da evitare](docs/screenshots/infart-game-screenshot-1.png)

L'uomo non ha trattato bene la Terra e l'atmosfera è al collasso. Ambientato in una città astratta in continuo cambiamento, **INFART** è un gioco _corri e scoreggia_ a scorrimento orizzontale: salta i buchi nella strada, evita gli hamburger più che puoi, altrimenti **esplodi**. E per saltare più in alto hai un'unica, irresistibile risorsa: una scoreggia ben assestata che ti spinge verso il cielo.

Il gioco ironizza sulla correlazione tra cibo, cambiamenti climatici e diritti dell'uomo: la storia completa è sulla [pagina del progetto](https://imaginesoftware.it/open-source-projects/infart).

## Caratteristiche

- Un livello infinito a difficoltà crescente, generato a caso
- Potenziamenti: fagioli, broccoli, jalapeño
- Colonna sonora originale, composta dallo sviluppatore
- Personaggio disegnato a mano ad acquerello
- Ottimizzato per la batteria dello smartphone
- Un sacco di scoregge

## Dietro le quinte

- **La città che si ricicla all'infinito.** I palazzi non vengono mai creati né distrutti durante la partita: un gruppo fisso di blocchi, quando esce a sinistra, viene riagganciato a destra dopo l'ultimo della fila. Niente allocazioni a ogni frame, meno batteria consumata. Vedi [`GrattacieliAutogeneranti.ts`](Web/src/background/GrattacieliAutogeneranti.ts).
- **Buche con metodo.** Ogni venti riposizionamenti si apre un varco la cui larghezza cresce con i metri percorsi, ma mai oltre il salto possibile: difficoltà deterministica e mai impossibile.
- **Un 3D che non c'è.** Le particelle della scoreggia hanno una coordinata Z fittizia e una proiezione prospettica (`focalLen / (focalLen + z)`): sprite piatti che sembrano una nuvola con volume, senza shader. Vedi [`Particle.ts`](Web/src/particleEmitters/Particle.ts).

![Il pianeta Terra di INFART, sempre più in difficoltà man mano che la partita prosegue](docs/screenshots/infart-game-screenshot-2.png)

![Il menù di INFART](docs/screenshots/infart-game-screenshot-menu.png)

## Tecnologie

Il gioco è in [`Web/`](Web): [TypeScript](https://www.typescriptlang.org), [PixiJS 8](https://pixijs.com) per la grafica, [Howler.js](https://howlerjs.com) per l'audio, [Navigo](https://github.com/krasimir/navigo) per le pagine, [Vite](https://vite.dev) per la build.

La versione originale, in C# con [MonoGame](https://github.com/MonoGame) e [FbonizziMonoGame](https://github.com/FrancescoBonizzi/FbonizziMonoGame), pubblicata a suo tempo sugli store Android e Windows, non è più in questo ramo: il suo codice completo, con gli originali di musica e grafica, è nel tag [`csharp-finale`](https://github.com/FrancescoBonizzi/InfartGame/tree/csharp-finale/CSharp).

## Avviarlo in locale

Serve [Node.js](https://nodejs.org) 20.19 o successivo (lo richiede Vite 7).

```bash
cd Web
npm install
npm run dev
```

Il gioco risponde su `http://localhost:5173/infart-play/`: il percorso coincide con quello di pubblicazione sul sito. `npm run build` produce la versione statica in `Web/dist`.

## Licenza

Codice, grafica e audio sono rilasciati sotto [licenza MIT](LICENSE). Il font Patrick Hand SC resta sotto la sua licenza, riportata in [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

Il repository è archiviato: il gioco è concluso e non riceve più sviluppo.

---

Se ti è piaciuto, puoi [offrirmi un espresso](https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=DTT7P8N3TV7N6&currency_code=EUR&source=url) ☕
