import React from "react";
import { ShieldCheck, FileUp, MessageCircle, CheckCircle2 } from "lucide-react";

export default function Steuer4youLanding() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl border border-zinc-200 bg-zinc-50" />
            <span className="text-sm font-semibold tracking-tight">Steuer4you</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-zinc-600 md:flex">
            <a href="#sofunktionierts" className="hover:text-zinc-900">So funktioniert’s</a>
            <a href="#preise" className="hover:text-zinc-900">Preise</a>
            <a href="#faq" className="hover:text-zinc-900">FAQ</a>
            <a href="#kontakt" className="hover:text-zinc-900">Kontakt</a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 md:inline-flex"
            >
              Login
            </a>
            <a
              href="#start"
              className="inline-flex rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Steuererklärung starten
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-12 md:pb-16 md:pt-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Für AG & SO · Fokus: erste Steuererklärung
            </div>
            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Steuererklärung ausfüllen —
              <span className="text-zinc-500"> einfach, digital, sicher.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 md:text-lg">
              Steuer4you hilft Lernenden, Studierenden und jungen Berufstätigen beim Ausfüllen der ersten Steuererklärung.
              Du lädst deine Unterlagen in einem sicheren Portal hoch — ich erledige den Rest und kläre Rückfragen direkt im Portal-Chat.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                id="start"
                href="/login"
                className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                Jetzt starten
              </a>
              <a
                href="#preise"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
              >
                Preise ansehen
              </a>
            </div>

            <div className="mt-6 grid gap-3 text-sm text-zinc-600 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" />
                Sichere Übertragung & geschütztes Portal
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Rückfragen einfach im Portal
              </div>
              <div className="flex items-center gap-2">
                <FileUp className="h-4 w-4" />
                Upload von Lohnausweis & Ausweisen
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Für einfache Privatpersonen (ohne Spezialfälle)
              </div>
            </div>
          </div>

          {/* Visual card */}
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm">
            <div className="rounded-2xl bg-white p-6">
              <div className="text-xs font-semibold text-zinc-500">Steuer4you · Ablauf</div>
              <ol className="mt-4 space-y-4">
                <li className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-900 text-sm font-semibold text-white">1</div>
                  <div>
                    <div className="text-sm font-semibold">Konto erstellen</div>
                    <div className="text-sm text-zinc-600">In 1 Minute registriert (E-Mail & Passwort).</div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-900 text-sm font-semibold text-white">2</div>
                  <div>
                    <div className="text-sm font-semibold">Unterlagen hochladen</div>
                    <div className="text-sm text-zinc-600">Lohnausweis, Zins-/Kapitalausweise, Krankenkasse, 3a …</div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-900 text-sm font-semibold text-white">3</div>
                  <div>
                    <div className="text-sm font-semibold">Fertig & Rückfragen</div>
                    <div className="text-sm text-zinc-600">Ich prüfe alles und kläre offene Punkte im Portal-Chat.</div>
                  </div>
                </li>
              </ol>

              <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="text-sm font-semibold">Welche Fälle sind geeignet?</div>
                <div className="mt-1 text-sm text-zinc-600">
                  Privatpersonen mit <span className="font-medium">einfachen</span> Verhältnissen (z.B. Lohnausweis, Bankausweise,
                  Krankenkasse, 3a). Keine Selbständigkeit, keine Immobilien, keine komplexen Ausland-Themen.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="sofunktionierts" className="border-t border-zinc-200/70 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">So funktioniert’s</h2>
          <p className="mt-3 max-w-2xl text-zinc-600">
            Du musst keine Steuer-Sprache können. Ich führe dich durch die Unterlagen und hole fehlende Informationen gezielt im Portal.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Registrieren",
                text: "Konto erstellen. Danach siehst du deine persönliche Checkliste.",
              },
              {
                title: "Upload & Checkliste",
                text: "Unterlagen hochladen. Du siehst sofort, was noch fehlt.",
              },
              {
                title: "Bearbeitung & Rückfragen",
                text: "Ich bearbeite deinen Fall und kläre Rückfragen direkt im Portal-Chat.",
              },
            ].map((c) => (
              <div key={c.title} className="rounded-3xl border border-zinc-200 p-6">
                <div className="text-sm font-semibold">{c.title}</div>
                <div className="mt-2 text-sm leading-relaxed text-zinc-600">{c.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="preise" className="border-t border-zinc-200/70 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Preise</h2>
          <p className="mt-3 max-w-2xl text-zinc-600">Transparent, ohne Überraschungen. Bezahlung z.B. per TWINT/Überweisung (später integrierbar).</p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <div className="text-sm font-semibold">Lernende/Studierende</div>
              <div className="mt-2 text-3xl font-semibold">CHF 69</div>
              <div className="mt-1 text-sm text-zinc-600">wenn du in Ausbildung bist</div>
              <ul className="mt-5 space-y-2 text-sm text-zinc-700">
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Lohnausweis, Bankausweise, Krankenkasse, 3a</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Rückfragen im Portal-Chat</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Checkliste & Status</li>
              </ul>
              <a href="/login" className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-800">Starten</a>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <div className="text-sm font-semibold">Normal arbeitend</div>
              <div className="mt-2 text-3xl font-semibold">CHF 79</div>
              <div className="mt-1 text-sm text-zinc-600">Pauschal pro Steuerjahr</div>
              <ul className="mt-5 space-y-2 text-sm text-zinc-700">
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Lohnausweis, Bankausweise, Krankenkasse, 3a</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Rückfragen im Portal-Chat</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Checkliste & Status</li>
              </ul>
              <a href="/login" className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-zinc-50">Starten</a>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <div className="text-sm font-semibold">Mit Wertschriften</div>
              <div className="mt-2 text-3xl font-semibold">CHF 89</div>
              <div className="mt-1 text-sm text-zinc-600">Depot-Auszug, einfache Positionen</div>
              <ul className="mt-5 space-y-2 text-sm text-zinc-700">
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Einfache Wertschriftenpositionen</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Keine komplexen Strukturen/Derivate</li>
              </ul>
              <a href="#kontakt" className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-zinc-50">Anfragen</a>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-zinc-600">
            Hinweis: Bei Spezialfällen (Selbständigkeit, Immobilien, komplexe Auslands-Themen etc.) kann Steuer4you nicht unterstützen.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-zinc-200/70 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">FAQ</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                q: "Ist das wirklich sicher?",
                a: "Das Ziel ist ein geschütztes Kundenportal mit Login, verschlüsselter Übertragung (HTTPS) und getrennten Kundenbereichen. In der finalen Version werden Uploads verschlüsselt gespeichert und nur für deinen Fall zugänglich gemacht.",
              },
              {
                q: "Welche Unterlagen brauche ich meistens?",
                a: "Typisch: Lohnausweis, Bank-Zins-/Kapitalausweis, Krankenkassenprämien, Säule 3a, Spendenbelege (falls vorhanden). Du bekommst im Portal eine Checkliste.",
              },
              {
                q: "In welchen Kantonen geht das?",
                a: "Zum Start: Aargau (AG) und Solothurn (SO).",
              },
              {
                q: "Wie laufen Rückfragen?",
                a: "Direkt im Portal-Chat. So bleibt alles an einem Ort und wir vermeiden WhatsApp/Private Chats für Dossiers.",
              },
            ].map((item) => (
              <div key={item.q} className="rounded-3xl border border-zinc-200 p-6">
                <div className="text-sm font-semibold">{item.q}</div>
                <div className="mt-2 text-sm leading-relaxed text-zinc-600">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="kontakt" className="border-t border-zinc-200/70 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Kontakt</h2>
          <p className="mt-3 max-w-2xl text-zinc-600">
            Schreib kurz, in welchem Kanton du steuerpflichtig bist (AG/SO) und ob du in Ausbildung bist.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <div className="text-sm font-semibold">E-Mail</div>
              <p className="mt-2 text-sm text-zinc-600">hello@steuer4you.ch (Platzhalter)</p>
              <div className="mt-4 text-xs text-zinc-500">(Später: Kontaktformular & Terminbuchung)</div>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <div className="text-sm font-semibold">Kurzcheck</div>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Privatperson</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />Keine Selbständigkeit / Immobilien</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" />AG oder SO</li>
              </ul>
            </div>
          </div>

          {/* Placeholder portal area */}
          <div id="login" className="mt-10 rounded-3xl border border-zinc-200 bg-white p-6">
            <div className="text-sm font-semibold">Kundenportal (Demo-Platzhalter)</div>
            <p className="mt-2 text-sm text-zinc-600">
              Hier kommt später der Login & Uploadbereich hin (Custom Web-App). Als nächster Schritt bauen wir: Auth, Kunden-Dashboard,
              Uploads und den Portal-Chat.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button className="rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800" disabled>
                Konto erstellen (kommt)
              </button>
              <button className="rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold hover:bg-zinc-50" disabled>
                Login (kommt)
              </button>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-zinc-600">
            Rechtlicher Hinweis: Steuer4you ist keine Steuerbehörde und ersetzt keine individuelle Rechtsberatung. Angaben ohne Gewähr.
          </p>
        </div>
      </section>

      <footer className="border-t border-zinc-200/70 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-10 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} Steuer4you</div>
          <div className="flex gap-4">
            <a className="hover:text-zinc-700" href="#">Impressum</a>
            <a className="hover:text-zinc-700" href="#">Datenschutz</a>
            <a className="hover:text-zinc-700" href="#">AGB</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
