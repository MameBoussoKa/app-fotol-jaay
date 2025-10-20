// Centralised application messages (French)
// Grouped by domain. Names are explicit and stable keys; values remain human-readable in FR.
export const Messages = {
  // Auth
  AUTH_LOGIN_SUCCESS: "Connexion réussie",
  AUTH_REGISTER_SUCCESS: "Inscription réussie",
  AUTH_LOGIN_FAILED: "Échec de l'authentification",
  AUTH_REGISTER_FAILED: "Échec de l'inscription",
  AUTH_REFRESH_TOKEN_MISSING: "Refresh token manquant",
  AUTH_REFRESH_SUCCESS: "Token rafraîchi avec succès",
  AUTH_REFRESH_FAILED: "Impossible de rafraîchir le token",
  AUTH_LOGOUT_SUCCESS: "Déconnexion réussie",
  LOGIN_PASSWORD_INCORECT:"Login ou mot de passe incorrect",
  USER_ALREADY_EXISTS: "Un utilisateur avec cet email existe déjà",
  AUTH_PROFILE_FAILED: "Échec de la récupération du profil utilisateur",
  AUTH_PROFILE_NOT_FOUND: "Profil utilisateur non trouvé",
  AUTH_PROFILE_SUCCESS: "Profil utilisateur récupéré avec succès",

  AUTH_HEADER_MISSING: "En-tête d'authentification manquant",



  // RBAC / Middleware
  TOKEN_REQUIRED: "Token d'accès requis",
  REFRESH_TOKEN_INVALID:"Refresh token invalide",
  TOKEN_INVALID_OR_EXPIRED: "Token invalide ou expiré",
  USER_NOT_AUTHENTICATED_OR_PROFILE_MISSING: "Utilisateur non authentifié ou profil manquant",
  USER_PROFILE_INVALID: (p: string) => `Profil utilisateur '${p}' non valide`,
  RESOURCE_NOT_CONFIGURED: (r: string, m: string) => `Ressource '${r}' avec méthode '${m}' non configurée`,
  ACCESS_FORBIDDEN_FOR_PROFILE: (profile: string, method: string, resource: string) => `Accès refusé: profil '${profile}' non autorisé pour '${method} /${resource}'`,

  // Generic
  ID_INVALID: "ID invalide",
  VALIDATION_ERROR: "Erreur de validation",
  PRISMA_ERROR: "Erreur Prisma",
  NOT_FOUND: "Ressource non trouvée",
  INTERNAL_SERVER_ERROR: "Erreur interne du serveur",

  // Domain: Tag
  TAG_NOT_FOUND: "Tag non trouvé",
  TAG_DELETED: "Tag supprimé",

  // Users
  USER_NOT_FOUND: "Utilisateur non trouvé",
  USER_ID_INVALID:"ID invalide",
  USER_EMAIL_EXISTS: "Un utilisateur avec cet email existe déjà",
  USER_EMAIL_ALREADY_USED: "Cet email est déjà utilisé",
  USER_CREATED_SUCCESS: "Utilisateur créé avec succès",
  USER_UPDATED_SUCCESS: "Utilisateur mis à jour avec succès",
  USER_TOGGLED_SUCCESS: (status: string) => `Utilisateur ${status === "Actif" ? "activé" : "désactivé"} avec succès`,
} as const;

export type MessageKey = keyof typeof Messages;