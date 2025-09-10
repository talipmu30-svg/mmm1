# HealthChain MVP - README

## Prerequisites
- Docker & Docker Compose
- Node.js (v16+)
- npm
- (Optional) Go and Fabric samples if you want to run Fabric tools locally

## Quick start (dev)
1. Start network (simple compose) -- `cd network && docker-compose up -d`
   - NOTE: for full Fabric network setup you'll need crypto material and configtx; this compose is a scaffold.
2. Start services: `cd services/fhir && docker-compose up -d`, same for keycloak and ipfs.
3. Build and install chaincode using Fabric CLI (peer lifecycle commands) - see official Fabric docs.
4. Start API Gateway: `cd services/api-gateway && npm install && npm run start`
5. Use HAPI FHIR UI: `http://localhost:8080/fhir` to add Patient/Observation.
6. Use IPFS API to add files and get CID: `http://localhost:5001/webui`.
7. Submit record to Fabric via API Gateway (which should call chaincode submitRecord).

## Next steps
- Implement Fabric connection and client wallet in `api-gateway`
- Add TLS & CA for production
- Implement Keycloak integration (OIDC) in API Gateway to protect endpoints
- Create scripts to generate crypto-config and bring up a full test-network using Fabric samples
