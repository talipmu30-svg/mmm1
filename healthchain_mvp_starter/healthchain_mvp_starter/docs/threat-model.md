# Threat model (summary)
- Threat: Malicious node attempting to alter private data
  - Mitigation: PDC ensures private data is not shared to unauthorized peers; on-chain hash mismatch detection
- Threat: Compromised user credentials
  - Mitigation: Enforce MFA via Keycloak, short-lived tokens, RBAC
- Threat: IPFS data deletion
  - Mitigation: Use pinning service or own IPFS cluster
