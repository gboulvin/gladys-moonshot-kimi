# Moonshot Kimi

Utilisez les modèles Kimi de [Moonshot AI](https://www.moonshot.ai) comme intelligence artificielle de votre assistant Gladys. C'est un service cloud : il faut une connexion internet et une clé d'API Moonshot.

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis la boutique des intégrations externes.
2. Cherchez **Moonshot Kimi** et cliquez sur **Installer**.
3. Attendez le démarrage du conteneur.

## Configuration

1. Créez une clé d'API sur la [plateforme Moonshot](https://platform.moonshot.ai/console/api-keys).
2. Dans l'onglet **Configuration** de l'intégration, collez-la dans **Clé d'API** et choisissez la plateforme qui l'a émise (internationale ou Chine).
3. Si besoin, changez le **modèle principal** (chat et scènes), le **modèle rapide** (aiguillage de chaque message vers son intention), la température et le délai maximal.
4. Enregistrez, puis sélectionnez **Moonshot Kimi** comme fournisseur d'IA dans les réglages d'intelligence artificielle de Gladys.

## Utilisation

Une fois sélectionnée, toutes les requêtes d'IA de Gladys passent par Kimi : le chat, l'aiguillage des intentions, l'action de scène `ai.ask` et le résumé hebdomadaire. L'intégration n'a ni appareils, ni déclencheurs, ni actions de scène, ni widgets : elle répond seulement à Gladys.

## Confidentialité

Moonshot voit chaque message du chat, l'historique et les états d'appareils utiles à la réponse. Gladys ne bascule jamais vers un autre fournisseur si Kimi est indisponible : la réponse nomme le problème.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez un ticket sur le [dépôt GitHub](https://github.com/gboulvin/gladys-moonshot-kimi/issues).
