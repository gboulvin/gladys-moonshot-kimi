# Moonshot Kimi

Nutzen Sie die Kimi-Modelle von [Moonshot AI](https://www.moonshot.ai) als künstliche Intelligenz Ihres Gladys-Assistenten. Es ist ein Cloud-Dienst: Er braucht eine Internetverbindung und einen Moonshot-API-Schlüssel.

## Installation

1. Öffnen Sie in Gladys **Integrationen** und dann den Store für externe Integrationen.
2. Suchen Sie **Moonshot Kimi** und klicken Sie auf **Installieren**.
3. Warten Sie, bis der Container gestartet ist.

## Konfiguration

1. Erstellen Sie einen API-Schlüssel auf der [Moonshot-Plattform](https://platform.moonshot.ai/console/api-keys).
2. Fügen Sie ihn im Reiter **Konfiguration** der Integration bei **API-Schlüssel** ein und wählen Sie die Plattform, die ihn ausgestellt hat (international oder China).
3. Ändern Sie bei Bedarf das **Hauptmodell** (Chat und Szenen), das **schnelle Modell** (Zuordnung jeder Nachricht zu ihrer Absicht), die Temperatur und das Zeitlimit.
4. Speichern Sie und wählen Sie dann in den KI-Einstellungen von Gladys **Moonshot Kimi** als KI-Anbieter.

## Verwendung

Nach der Auswahl laufen alle KI-Anfragen von Gladys über Kimi: der Chat, die Absichtserkennung, die Szenenaktion `ai.ask` und die Wochenzusammenfassung. Die Integration hat keine Geräte, Szenen-Auslöser, Szenenaktionen oder Widgets: Sie antwortet nur Gladys.

## Datenschutz

Moonshot sieht jede Chat-Nachricht, den Verlauf und die für die Antwort nötigen Gerätezustände. Gladys wechselt nie zu einem anderen Anbieter, wenn Kimi nicht erreichbar ist: Die Antwort nennt das Problem.

## Hilfe

Eine Frage oder ein Problem? Fragen Sie im [Gladys-Community-Forum](https://community.gladysassistant.com) oder eröffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-moonshot-kimi/issues).
