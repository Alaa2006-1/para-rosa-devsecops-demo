# Para Rosa · Démonstration DevSecOps

Ce composant React pédagogique illustre le contrôle du nom d’un produit. Le dépôt ne contient ni catalogue ni application complète.

## Démonstration

Sur une branche de test, remplacer la ligne 2 de ProductCard.jsx par

```jsx
  return <h3 dangerouslySetInnerHTML={{ __html: product.name }} />
```

Ouvrir une pull request vers main et consulter Checks puis Semgrep. La règle locale signale cette forme précise de rendu HTML. Le risque dépend de la provenance et du traitement des données.

Pour corriger, modifier la même branche et rétablir

```jsx
  return <h3>{product.name}</h3>
```

Le contrôle se relance sur la pull request. Vérifier le résultat avant toute fusion.
