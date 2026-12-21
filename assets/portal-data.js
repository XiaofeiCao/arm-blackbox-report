window.__ARM_BLACKBOX_PORTAL_DATA__ = {
  "schemaVersion": "1.0",
  "generatedAt": "2026-12-21T08:44:41.072Z",
  "portfolioSummary": {
    "totalServices": 1,
    "totalOperations": 48,
    "testedOperations": 42,
    "apiCoveragePercent": 87.5,
    "parameterCoverage": {
      "total": 514,
      "exercised": 227,
      "percent": 44.2,
      "requiredTotal": 202,
      "requiredExercised": 181,
      "requiredPercent": 89.6,
      "optionalTotal": 312,
      "optionalExercised": 46,
      "optionalPercent": 14.7,
      "byLocation": {
        "path": {
          "total": 145,
          "exercised": 129
        },
        "query": {
          "total": 55,
          "exercised": 44
        },
        "header": {
          "total": 0,
          "exercised": 0
        },
        "body": {
          "total": 314,
          "exercised": 54
        }
      }
    },
    "totalDiscrepancies": 14,
    "blockingDiscrepancies": 3,
    "warningDiscrepancies": 11,
    "totalGeneratedExamples": 42,
    "oavCompleteExamples": 30
  },
  "services": [
    {
      "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
      "serviceName": "keyvault",
      "providerNamespace": "Microsoft.KeyVault",
      "apiVersion": "2026-06-01-preview",
      "availableApiVersions": [
        "2025-05-01",
        "2026-02-01",
        "2026-05-15",
        "2026-06-01-preview"
      ],
      "armBaseUrl": "https://management.azure.com",
      "specRelativeDir": "specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault",
      "githubSpecUrl": "https://github.com/Azure/azure-rest-api-specs/tree/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault",
      "testedAt": "2026-12-21T08:44:40.943Z",
      "region": "eastus2",
      "rgCleanupStatus": "deleted",
      "apiCoverage": {
        "totalOperations": 48,
        "testedOperations": 42,
        "coveragePercent": 87.5,
        "passedClean": 31,
        "passedWithMismatch": 11,
        "failedServiceError": 2,
        "blocked": 4,
        "pending": 0
      },
      "parameterCoverage": {
        "total": 514,
        "exercised": 227,
        "percent": 44.2,
        "requiredTotal": 202,
        "requiredExercised": 181,
        "requiredPercent": 89.6,
        "optionalTotal": 312,
        "optionalExercised": 46,
        "optionalPercent": 14.7,
        "byLocation": {
          "path": {
            "total": 145,
            "exercised": 129
          },
          "query": {
            "total": 55,
            "exercised": 44
          },
          "header": {
            "total": 0,
            "exercised": 0
          },
          "body": {
            "total": 314,
            "exercised": 54
          }
        }
      },
      "discrepancySummary": {
        "total": 14,
        "blocking": 3,
        "warning": 11,
        "info": 0,
        "byRule": {
          "SCHEMA-REQUEST-REJECTED": 5,
          "LRO-HEADER-DRIFT": 1,
          "SCHEMA-RESPONSE-DRIFT": 4,
          "ROUNDTRIP-MUTABILITY-DRIFT": 2,
          "LRO-UNDECLARED": 2
        },
        "byCategory": {
          "Breaking Change in Live API": 0,
          "Undocumented API Behaviors": 5,
          "Inconsistency Between API Behavior and API Spec": 6,
          "Published API or API Spec Is Not Public Facing": 0,
          "Gaps in API Design": 3
        }
      },
      "generatedExamplesCount": 42,
      "oavCompleteExamplesCount": 30,
      "discrepancies": [
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "SCHEMA-REQUEST-REJECTED",
          "category": "Undocumented API Behaviors",
          "severity": "warning",
          "operationId": "Vaults_CreateOrUpdate",
          "sourceLabel": "Vault.tsp:77",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L77",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "Vaults_CreateOrUpdate",
              "sourceLabel": "Vault.tsp:77",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L77",
              "snippet": {
                "startLine": 77,
                "highlightLine": 77,
                "lines": [
                  "  createOrUpdate is Azure.ResourceManager.Legacy.CreateOrUpdateAsync\u003c",
                  "    Vault,",
                  "    Request = VaultCreateOrUpdateParameters,",
                  "    Response =",
                  "      | Vault",
                  "      | ArmResourceCreatedResponse\u003c",
                  "          Vault,",
                  "          LroHeaders = ArmLroLocationHeader\u003cFinalResult = Vault\u003e \u0026",
                  "            Azure.Core.Foundations.RetryAfterHeader",
                  "        \u003e,",
                  "    Error = CloudError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Request payload satisfied the TypeSpec request model (0 request schema errors), but live service rejected it with HTTP 400.",
          "specExpectation": "Payload conforming to Vaults_CreateOrUpdate TypeSpec parameter/body models should be accepted or constraints should be modeled in TypeSpec.",
          "actualWireBehavior": "Service returned HTTP 400: {\"error\":{\"code\":\"BadRequest\",\"message\":\"The property \\\"enablePurgeProtection\\\" cannot be set to false. Enabling the purge protection for a vault is an irreversible action.\"}}",
          "evidence": {
            "status": 400,
            "errorBody": {
              "error": {
                "code": "BadRequest",
                "message": "The property \"enablePurgeProtection\" cannot be set to false. Enabling the purge protection for a vault is an irreversible action."
              }
            }
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "LRO-HEADER-DRIFT",
          "category": "Gaps in API Design",
          "severity": "blocking",
          "operationId": "Vaults_CreateOrUpdate",
          "sourceLabel": "Vault.tsp:77",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L77",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "Vaults_CreateOrUpdate",
              "sourceLabel": "Vault.tsp:77",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L77",
              "snippet": {
                "startLine": 77,
                "highlightLine": 77,
                "lines": [
                  "  createOrUpdate is Azure.ResourceManager.Legacy.CreateOrUpdateAsync\u003c",
                  "    Vault,",
                  "    Request = VaultCreateOrUpdateParameters,",
                  "    Response =",
                  "      | Vault",
                  "      | ArmResourceCreatedResponse\u003c",
                  "          Vault,",
                  "          LroHeaders = ArmLroLocationHeader\u003cFinalResult = Vault\u003e \u0026",
                  "            Azure.Core.Foundations.RetryAfterHeader",
                  "        \u003e,",
                  "    Error = CloudError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Async response on Vaults_CreateOrUpdate returned HTTP 200 (provisioningState=RegisteringDns) without any Azure-AsyncOperation or Location polling header.",
          "specExpectation": "ARM LRO responses returning 202 or non-terminal provisioningState must include Azure-AsyncOperation and/or Location polling headers matching declared response headers.",
          "actualWireBehavior": "HTTP 200 returned headers [cache-control, content-length, content-type, date, expires, pragma, strict-transport-security, x-aspnet-version, x-cache, x-content-type-options, x-ms-client-request-id, x-ms-correlation-request-id, x-ms-keyvault-service-version, x-ms-operation-identifier, x-ms-ratelimit-remaining-subscription-global-writes, x-ms-ratelimit-remaining-subscription-writes, x-ms-request-id, x-ms-routing-request-id, x-msedge-ref] with no polling URL.",
          "evidence": {
            "statusCode": 200,
            "initialStatus": 200,
            "initialProvisioningState": "RegisteringDns",
            "declaredHeadersForStatus": []
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "SCHEMA-RESPONSE-DRIFT",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "warning",
          "operationId": "ManagedHsms_CreateOrUpdate",
          "sourceLabel": "ManagedHsm.tsp:63",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L63",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "ManagedHsms_CreateOrUpdate",
              "sourceLabel": "ManagedHsm.tsp:63",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L63",
              "snippet": {
                "startLine": 61,
                "highlightLine": 63,
                "lines": [
                  "  #suppress \"@azure-tools/typespec-azure-resource-manager/arm-put-operation-response-codes\" \"FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details\"",
                  "  #suppress \"@azure-tools/typespec-azure-resource-manager/no-response-body\" \"FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details\"",
                  "  createOrUpdate is ArmResourceCreateOrReplaceAsync\u003c",
                  "    ManagedHsm,",
                  "    Response =",
                  "      | ArmResourceUpdatedResponse\u003cManagedHsm\u003e",
                  "      | (ArmAcceptedLroResponse\u003cLroHeaders = ArmLroLocationHeader\u003cFinalResult = ManagedHsm\u003e \u0026",
                  "          Azure.Core.Foundations.RetryAfterHeader\u003e \u0026 {",
                  "          @bodyRoot",
                  "          _: ManagedHsm;",
                  "        }),",
                  "    Error = ManagedHsmError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "TypeSpec wire validator found 1 response schema discrepancy(ies) on ManagedHsms_CreateOrUpdate.",
          "specExpectation": "Live response body and headers must conform to the TypeSpec response model for HTTP 202.",
          "actualWireBehavior": "[MISSING_REQUIRED_RESPONSE_BODY] HTTP 202 on \"ManagedHsms_CreateOrUpdate\" (initial) returned an empty body, but TypeSpec requires a response body.",
          "evidence": {
            "statusCode": 202,
            "issues": [
              {
                "code": "MISSING_REQUIRED_RESPONSE_BODY",
                "message": "HTTP 202 on \"ManagedHsms_CreateOrUpdate\" (initial) returned an empty body, but TypeSpec requires a response body.",
                "path": "$.response.body",
                "severity": "error"
              }
            ]
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "SCHEMA-RESPONSE-DRIFT",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "warning",
          "operationId": "MHSMPrivateLinkResources_ListByMHSMResource",
          "sourceLabel": "ManagedHsm.tsp:142",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L142",
          "sourceRefs": [
            {
              "role": "property",
              "symbol": "TrackedResource.location",
              "sourceLabel": "@azure-tools/typespec-azure-resource-manager/lib/common-types/types.tsp:48"
            },
            {
              "role": "operation",
              "symbol": "MHSMPrivateLinkResources_ListByMHSMResource",
              "sourceLabel": "ManagedHsm.tsp:142",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L142",
              "snippet": {
                "startLine": 139,
                "highlightLine": 142,
                "lines": [
                  "  #suppress \"@azure-tools/typespec-azure-core/casing-style\" \"FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details\"",
                  "  @get",
                  "  @action(\"privateLinkResources\")",
                  "  listByMHSMResource is ArmResourceActionSync\u003c",
                  "    ManagedHsm,",
                  "    void,",
                  "    ArmResponse\u003cMhsmPrivateLinkResourceListResult\u003e,",
                  "    Error = CloudError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "TypeSpec wire validator found 1 response schema discrepancy(ies) on MHSMPrivateLinkResources_ListByMHSMResource.",
          "specExpectation": "Live response body and headers must conform to the TypeSpec response model for HTTP 200.",
          "actualWireBehavior": "[MISSING_REQUIRED_PROPERTY] Missing required property \"location\" on model \"MhsmPrivateLinkResource\" at $.response.body.value[0].location.",
          "evidence": {
            "statusCode": 200,
            "issues": [
              {
                "code": "MISSING_REQUIRED_PROPERTY",
                "message": "Missing required property \"location\" on model \"MhsmPrivateLinkResource\" at $.response.body.value[0].location.",
                "path": "$.response.body.value[0].location",
                "severity": "error",
                "sourceLocation": {
                  "file": "types.tsp",
                  "line": 48,
                  "column": 3
                },
                "symbolName": "TrackedResource.location",
                "propertyLocation": {
                  "file": "types.tsp",
                  "line": 48,
                  "column": 3
                },
                "propertySymbol": "TrackedResource.location"
              }
            ]
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "SCHEMA-REQUEST-REJECTED",
          "category": "Undocumented API Behaviors",
          "severity": "warning",
          "operationId": "ManagedHsms_Update",
          "sourceLabel": "ManagedHsm.tsp:80",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L80",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "ManagedHsms_Update",
              "sourceLabel": "ManagedHsm.tsp:80",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L80",
              "snippet": {
                "startLine": 78,
                "highlightLine": 80,
                "lines": [
                  "  #suppress \"@azure-tools/typespec-azure-resource-manager/no-response-body\" \"FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details\"",
                  "  @patch(#{ implicitOptionality: false })",
                  "  update is ArmCustomPatchAsync\u003c",
                  "    ManagedHsm,",
                  "    PatchModel = ManagedHsm,",
                  "    Response =",
                  "      | ArmResponse\u003cManagedHsm\u003e",
                  "      | (ArmAcceptedLroResponse\u003cLroHeaders = ArmLroLocationHeader\u003cFinalResult = ManagedHsm\u003e \u0026",
                  "          Azure.Core.Foundations.RetryAfterHeader\u003e \u0026 {",
                  "          @bodyRoot",
                  "          _: ManagedHsm;",
                  "        }),",
                  "    Error = ManagedHsmError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Request payload satisfied the TypeSpec request model (0 request schema errors), but live service rejected it with HTTP 400.",
          "specExpectation": "Payload conforming to ManagedHsms_Update TypeSpec parameter/body models should be accepted or constraints should be modeled in TypeSpec.",
          "actualWireBehavior": "Service returned HTTP 400: {\"error\":{\"code\":\"BadRequest\",\"message\":\"The request does not contain a valid 'TenantId' property.\"}}",
          "evidence": {
            "status": 400,
            "errorBody": {
              "error": {
                "code": "BadRequest",
                "message": "The request does not contain a valid 'TenantId' property."
              }
            }
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "SCHEMA-REQUEST-REJECTED",
          "category": "Undocumented API Behaviors",
          "severity": "warning",
          "operationId": "ManagedHsmKeys_CreateIfNotExist",
          "sourceLabel": "ManagedHsmKey.tsp:77",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L77",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "ManagedHsmKeys_CreateIfNotExist",
              "sourceLabel": "ManagedHsmKey.tsp:77",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L77",
              "snippet": {
                "startLine": 76,
                "highlightLine": 77,
                "lines": [
                  "  #suppress \"@azure-tools/typespec-azure-resource-manager/arm-put-operation-response-codes\" \"FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details\"",
                  "  createIfNotExist is ManagedHsmKeyOps.CreateOrUpdateSync\u003c",
                  "    ManagedHsmKey,",
                  "    Request = ManagedHsmKeyCreateParameters,",
                  "    Response = ArmResourceUpdatedResponse\u003cManagedHsmKey\u003e,",
                  "    OverrideErrorType = CloudError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Request payload satisfied the TypeSpec request model (0 request schema errors), but live service rejected it with HTTP 400.",
          "specExpectation": "Payload conforming to ManagedHsmKeys_CreateIfNotExist TypeSpec parameter/body models should be accepted or constraints should be modeled in TypeSpec.",
          "actualWireBehavior": "Service returned HTTP 400: {\"error\":{\"code\":\"SettingDisabled\",\"message\":\"[SettingDisabled (Forbidden)] Azure Resource Manager (ARM) authorization is not permitted by default. Authorized administrators must first enable the setting 'AllowKeyManagementOperationsThroughARM' on a Managed HSM or key management operations originati",
          "evidence": {
            "status": 400,
            "errorBody": {
              "error": {
                "code": "SettingDisabled",
                "message": "[SettingDisabled (Forbidden)] Azure Resource Manager (ARM) authorization is not permitted by default. Authorized administrators must first enable the setting 'AllowKeyManagementOperationsThroughARM' on a Managed HSM or key management operations originating from ARM will not succeed. For more details, please read https://aka.ms/mhsm_arm_setting. (Activity ID: 6ca05aca-fd14-11f1-a936-7c1e52c68259)"
              }
            }
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "SCHEMA-REQUEST-REJECTED",
          "category": "Undocumented API Behaviors",
          "severity": "warning",
          "operationId": "Secrets_CreateOrUpdate",
          "sourceLabel": "Secret.tsp:54",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L54",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "Secrets_CreateOrUpdate",
              "sourceLabel": "Secret.tsp:54",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L54",
              "snippet": {
                "startLine": 53,
                "highlightLine": 54,
                "lines": [
                  "  @armResourceCreateOrUpdate(Secret)",
                  "  createOrUpdate is Azure.ResourceManager.Foundations.ArmCreateOperation\u003c",
                  "    ResourceInstanceParameters\u003c",
                  "      Secret,",
                  "      Azure.ResourceManager.Foundations.DefaultBaseParameters\u003cSecret\u003e",
                  "    \u003e,",
                  "    SecretCreateOrUpdateParameters,",
                  "    Response = ArmResponse\u003cSecret\u003e | ArmResourceCreatedSyncResponse\u003cSecret\u003e,",
                  "    ErrorResponse = CloudError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Request payload satisfied the TypeSpec request model (0 request schema errors), but live service rejected it with HTTP 400.",
          "specExpectation": "Payload conforming to Secrets_CreateOrUpdate TypeSpec parameter/body models should be accepted or constraints should be modeled in TypeSpec.",
          "actualWireBehavior": "Service returned HTTP 400: {\"error\":{\"code\":\"ParameterNotSpecified\",\"message\":\"The parameter value is not specified.\"}}",
          "evidence": {
            "status": 400,
            "errorBody": {
              "error": {
                "code": "ParameterNotSpecified",
                "message": "The parameter value is not specified."
              }
            }
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "ROUNDTRIP-MUTABILITY-DRIFT",
          "category": "Gaps in API Design",
          "severity": "warning",
          "operationId": "Secrets_CreateOrUpdate",
          "sourceLabel": "Secret.tsp:54",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L54",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "Secrets_CreateOrUpdate",
              "sourceLabel": "Secret.tsp:54",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L54",
              "snippet": {
                "startLine": 53,
                "highlightLine": 54,
                "lines": [
                  "  @armResourceCreateOrUpdate(Secret)",
                  "  createOrUpdate is Azure.ResourceManager.Foundations.ArmCreateOperation\u003c",
                  "    ResourceInstanceParameters\u003c",
                  "      Secret,",
                  "      Azure.ResourceManager.Foundations.DefaultBaseParameters\u003cSecret\u003e",
                  "    \u003e,",
                  "    SecretCreateOrUpdateParameters,",
                  "    Response = ArmResponse\u003cSecret\u003e | ArmResourceCreatedSyncResponse\u003cSecret\u003e,",
                  "    ErrorResponse = CloudError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Writable non-secret property(ies) [properties.value] sent in PUT were absent from the resource representation returned by the service.",
          "specExpectation": "Writable properties without x-ms-mutability: [\"create\", \"update\"]-only/secret semantics should round-trip in GET/PUT responses.",
          "actualWireBehavior": "Properties omitted in response: [properties.value].",
          "evidence": {
            "droppedProperties": [
              "properties.value"
            ]
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "SCHEMA-RESPONSE-DRIFT",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "warning",
          "operationId": "Keys_Get",
          "sourceLabel": "Key.tsp:73",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L73",
          "sourceRefs": [
            {
              "role": "definition",
              "symbol": "KeyRotationPolicyActionType",
              "sourceLabel": "models.tsp:532",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/models.tsp#L532",
              "snippet": {
                "startLine": 530,
                "highlightLine": 532,
                "lines": [
                  " */",
                  "#suppress \"@azure-tools/typespec-azure-core/no-enum\" \"FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details\"",
                  "enum KeyRotationPolicyActionType {",
                  "  rotate,",
                  "  notify,"
                ]
              }
            },
            {
              "role": "property",
              "symbol": "Action.type",
              "sourceLabel": "models.tsp:824",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/models.tsp#L824",
              "snippet": {
                "startLine": 820,
                "highlightLine": 824,
                "lines": [
                  "model Action {",
                  "  /**",
                  "   * The type of action.",
                  "   */",
                  "  type?: KeyRotationPolicyActionType;",
                  "}",
                  ""
                ]
              }
            },
            {
              "role": "operation",
              "symbol": "Keys_Get",
              "sourceLabel": "Key.tsp:73",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L73",
              "snippet": {
                "startLine": 73,
                "highlightLine": 73,
                "lines": [
                  "  get is KeyOps.Read\u003cKey, OverrideErrorType = CloudError\u003e;"
                ]
              }
            }
          ],
          "summary": "TypeSpec wire validator found 1 response schema discrepancy(ies) on Keys_Get.",
          "specExpectation": "Live response body and headers must conform to the TypeSpec response model for HTTP 200.",
          "actualWireBehavior": "[INVALID_ENUM_VALUE] Value \"Notify\" is not a valid member of closed enum \"KeyRotationPolicyActionType\" ([rotate, notify]) at $.response.body.properties.rotationPolicy.lifetimeActions[0].action.type.",
          "evidence": {
            "statusCode": 200,
            "issues": [
              {
                "code": "INVALID_ENUM_VALUE",
                "message": "Value \"Notify\" is not a valid member of closed enum \"KeyRotationPolicyActionType\" ([rotate, notify]) at $.response.body.properties.rotationPolicy.lifetimeActions[0].action.type.",
                "path": "$.response.body.properties.rotationPolicy.lifetimeActions[0].action.type",
                "severity": "error",
                "sourceLocation": {
                  "file": "specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/models.tsp",
                  "line": 532,
                  "column": 6
                },
                "symbolName": "KeyRotationPolicyActionType",
                "propertyLocation": {
                  "file": "specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/models.tsp",
                  "line": 824,
                  "column": 3
                },
                "propertySymbol": "Action.type"
              }
            ]
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "ROUNDTRIP-MUTABILITY-DRIFT",
          "category": "Gaps in API Design",
          "severity": "warning",
          "operationId": "Secrets_Get",
          "sourceLabel": "Secret.tsp:48",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L48",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "Secrets_Get",
              "sourceLabel": "Secret.tsp:48",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L48",
              "snippet": {
                "startLine": 48,
                "highlightLine": 48,
                "lines": [
                  "  get is ArmResourceRead\u003cSecret, Error = CloudError\u003e;"
                ]
              }
            }
          ],
          "summary": "Writable non-secret property(ies) [properties.value] sent in PUT were absent from the resource representation returned by the service.",
          "specExpectation": "Writable properties without x-ms-mutability: [\"create\", \"update\"]-only/secret semantics should round-trip in GET/PUT responses.",
          "actualWireBehavior": "Properties omitted in response: [properties.value].",
          "evidence": {
            "droppedProperties": [
              "properties.value"
            ]
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "SCHEMA-REQUEST-REJECTED",
          "category": "Undocumented API Behaviors",
          "severity": "warning",
          "operationId": "Secrets_Update",
          "sourceLabel": "Secret.tsp:68",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L68",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "Secrets_Update",
              "sourceLabel": "Secret.tsp:68",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L68",
              "snippet": {
                "startLine": 67,
                "highlightLine": 68,
                "lines": [
                  "  @patch(#{ implicitOptionality: false })",
                  "  update is ArmCustomPatchSync\u003c",
                  "    Secret,",
                  "    PatchModel = SecretPatchParameters,",
                  "    Response = ArmResponse\u003cSecret\u003e | ArmResourceCreatedSyncResponse\u003cSecret\u003e,",
                  "    Error = CloudError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Request payload satisfied the TypeSpec request model (0 request schema errors), but live service rejected it with HTTP 400.",
          "specExpectation": "Payload conforming to Secrets_Update TypeSpec parameter/body models should be accepted or constraints should be modeled in TypeSpec.",
          "actualWireBehavior": "Service returned HTTP 400: {\"error\":{\"code\":\"ParameterNotSpecified\",\"message\":\"The parameter value is not specified.\"}}",
          "evidence": {
            "status": 400,
            "errorBody": {
              "error": {
                "code": "ParameterNotSpecified",
                "message": "The parameter value is not specified."
              }
            }
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "LRO-UNDECLARED",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "blocking",
          "operationId": "MHSMPrivateEndpointConnections_Put",
          "sourceLabel": "MhsmPrivateEndpointConnection.tsp:69",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L69",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "MHSMPrivateEndpointConnections_Put",
              "sourceLabel": "MhsmPrivateEndpointConnection.tsp:69",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L69",
              "snippet": {
                "startLine": 68,
                "highlightLine": 69,
                "lines": [
                  "  #suppress \"@azure-tools/typespec-azure-resource-manager/arm-put-operation-response-codes\" \"FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details\"",
                  "  put is ArmResourceCreateOrReplaceSync\u003c",
                  "    MhsmPrivateEndpointConnection,",
                  "    Response = ArmResourceUpdatedResponse\u003cMhsmPrivateEndpointConnection\u003e \u0026",
                  "      Azure.Core.Foundations.RetryAfterHeader \u0026 {",
                  "        /**",
                  "         * (specified only if operation does not finish synchronously) The URI to poll for completion status. The response of this URI may be synchronous or asynchronous.",
                  "         */",
                  "        @header(\"Azure-AsyncOperation\")",
                  "        azureAsyncOperation: string;",
                  "      },",
                  "    Error = CloudError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Live service executes MHSMPrivateEndpointConnections_Put as a Long-Running Operation, but TypeSpec models it as synchronous.",
          "specExpectation": "Synchronous PUT operation in TypeSpec (no LRO metadata; declared statuses: 200).",
          "actualWireBehavior": "Initial HTTP 200 exhibited LRO signals [header-azure-asyncoperation, non-terminal-provisioning-state:Updating]; polled 7 time(s) via azure-asyncoperation to terminal state \"Succeeded\".",
          "evidence": {
            "statusCode": 200,
            "initialStatus": 200,
            "pollingHeaders": {
              "azure-asyncoperation": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMTozOS42ODAxMjUxWiIsImV0YWciOiJjMzEwYjBhZDQ1OGQ0ZDFhOTMzMGRiYzc4ZGM0MWQ4OSJ9"
            },
            "detectionSignals": [
              "header-azure-asyncoperation",
              "non-terminal-provisioning-state:Updating"
            ],
            "pollCount": 7
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "LRO-UNDECLARED",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "blocking",
          "operationId": "PrivateEndpointConnections_Put",
          "sourceLabel": "PrivateEndpointConnection.tsp:64",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L64",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "PrivateEndpointConnections_Put",
              "sourceLabel": "PrivateEndpointConnection.tsp:64",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L64",
              "snippet": {
                "startLine": 63,
                "highlightLine": 64,
                "lines": [
                  "  #suppress \"@azure-tools/typespec-azure-resource-manager/arm-put-operation-response-codes\" \"FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details\"",
                  "  put is ArmResourceCreateOrReplaceSync\u003c",
                  "    PrivateEndpointConnection,",
                  "    Response = ArmResourceUpdatedResponse\u003cPrivateEndpointConnection\u003e \u0026",
                  "      Azure.Core.Foundations.RetryAfterHeader \u0026 {",
                  "        /**",
                  "         * (specified only if operation does not finish synchronously) The URI to poll for completion status. The response of this URI may be synchronous or asynchronous.",
                  "         */",
                  "        @header(\"Azure-AsyncOperation\")",
                  "        azureAsyncOperation: string;",
                  "      },",
                  "    Error = CloudError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Live service executes PrivateEndpointConnections_Put as a Long-Running Operation, but TypeSpec models it as synchronous.",
          "specExpectation": "Synchronous PUT operation in TypeSpec (no LRO metadata; declared statuses: 200).",
          "actualWireBehavior": "Initial HTTP 200 exhibited LRO signals [header-azure-asyncoperation, non-terminal-provisioning-state:Updating]; polled 7 time(s) via azure-asyncoperation to terminal state \"Succeeded\".",
          "evidence": {
            "statusCode": 200,
            "initialStatus": 200,
            "pollingHeaders": {
              "azure-asyncoperation": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMjozMS4wNDMyNDI4WiIsImV0YWciOiIyNjlhNGQ1Zjg0ZTg0YWU4OTg2MjkyNTJkMmMzYjFhMiJ9"
            },
            "detectionSignals": [
              "header-azure-asyncoperation",
              "non-terminal-provisioning-state:Updating"
            ],
            "pollCount": 7
          }
        },
        {
          "serviceId": "microsoft.keyvault::2026-06-01-preview::48f09746",
          "providerNamespace": "Microsoft.KeyVault",
          "apiVersion": "2026-06-01-preview",
          "ruleId": "SCHEMA-RESPONSE-DRIFT",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "warning",
          "operationId": "ManagedHsms_PurgeDeleted",
          "sourceLabel": "DeletedManagedHsm.tsp:37",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/DeletedManagedHsm.tsp#L37",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "ManagedHsms_PurgeDeleted",
              "sourceLabel": "DeletedManagedHsm.tsp:37",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/DeletedManagedHsm.tsp#L37",
              "snippet": {
                "startLine": 36,
                "highlightLine": 37,
                "lines": [
                  "  @action(\"purge\")",
                  "  purgeDeleted is ArmResourceActionAsyncBase\u003c",
                  "    DeletedManagedHsm,",
                  "    void,",
                  "    Response = ArmAcceptedLroResponse,",
                  "    BaseParameters = Azure.ResourceManager.Foundations.SubscriptionBaseParameters,",
                  "    Error = ManagedHsmError",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "TypeSpec wire validator found 1 response schema discrepancy(ies) on ManagedHsms_PurgeDeleted.",
          "specExpectation": "Live response body and headers must conform to the TypeSpec response model for HTTP 202.",
          "actualWireBehavior": "[UNDECLARED_RESPONSE_STATUS] HTTP 200 on \"ManagedHsms_PurgeDeleted\" (poll) is not declared in TypeSpec response contract.",
          "evidence": {
            "statusCode": 202,
            "issues": [
              {
                "code": "UNDECLARED_RESPONSE_STATUS",
                "message": "HTTP 200 on \"ManagedHsms_PurgeDeleted\" (poll) is not declared in TypeSpec response contract.",
                "path": "$.response.status",
                "severity": "error"
              }
            ]
          }
        }
      ],
      "operations": [
        {
          "operationId": "ManagedHsms_CheckMhsmNameAvailability",
          "method": "POST",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/checkMhsmNameAvailability",
          "phase": "preflight-discovery",
          "resourceType": "Microsoft.KeyVault/checkMhsmNameAvailability",
          "scope": "subscription",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "routes.tsp:100",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/routes.tsp#L100",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 3,
            "exercised": 3,
            "percent": 100,
            "requiredTotal": 3,
            "requiredExercised": 3,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 1,
                "exercised": 1
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 1,
                "exercised": 1
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "name",
              "in": "body",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "POST",
              "status": 200,
              "durationMs": 392,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/checkMhsmNameAvailability?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_CheckMhsmNameAvailability_available-name",
              "content": {
                "title": "ManagedHsms_CheckMhsmNameAvailability (available-name)",
                "operationId": "ManagedHsms_CheckMhsmNameAvailability",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "mhsmName": {
                    "name": "bbxmhsm-e19e0d",
                    "type": "Microsoft.KeyVault/managedHSMs"
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "nameAvailable": true
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Operations_List",
          "method": "GET",
          "pathTemplate": "/providers/Microsoft.KeyVault/operations",
          "phase": "preflight-discovery",
          "resourceType": "Microsoft.KeyVault/operations",
          "scope": "tenant",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "@azure-tools/typespec-azure-resource-manager/lib/legacy-types/interfaces.tsp:35",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 1,
            "exercised": 1,
            "percent": 100,
            "requiredTotal": 1,
            "requiredExercised": 1,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 0,
                "exercised": 0
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 424,
              "sanitizedUrl": "/providers/Microsoft.KeyVault/operations?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Operations_List",
              "content": {
                "title": "Operations_List",
                "operationId": "Operations_List",
                "parameters": {
                  "api-version": "2026-06-01-preview"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "name": "Microsoft.KeyVault/register/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Subscription",
                            "operation": "Register Subscription",
                            "description": "Registers a subscription"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/unregister/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Subscription",
                            "operation": "Unregister Subscription",
                            "description": "Unregisters a subscription"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/operations/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Operations",
                            "operation": "Available Key Vault Operations",
                            "description": "Lists operations available on Microsoft.KeyVault resource provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/locations/operationResults/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Long Run Operation Result",
                            "operation": "Check Operation Result",
                            "description": "Check the result of a long run operation"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/checkNameAvailability/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Name Availability",
                            "operation": "Check Name Availability",
                            "description": "Checks that a key vault name is valid and is not in use"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/locations/deleteVirtualNetworkOrSubnets/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Location",
                            "operation": "Delete virtual network or subnets notification",
                            "description": "Notifies Microsoft.KeyVault that a virtual network or subnet is being deleted"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Vault",
                            "operation": "View Key Vault",
                            "description": "View the properties of a key vault"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Vault",
                            "operation": "Update Key Vault",
                            "description": "Creates a new key vault or updates the properties of an existing key vault. Certain properties may require more permissions."
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Vault",
                            "operation": "Delete Key Vault",
                            "description": "Deletes a key vault"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/deploy/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Vault",
                            "operation": "Use Vault for Azure Deployments",
                            "description": "Enables access to secrets in a key vault when deploying Azure resources"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/accessPolicies/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Access Policy",
                            "operation": "Update Access Policy",
                            "description": "Updates an existing access policy by merging or replacing, or adds a new access policy to the key vault."
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/providers/Microsoft.Insights/logDefinitions/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Vault Log Definition",
                            "operation": "Read log definition",
                            "description": "Gets the available logs for a key vault"
                          },
                          "isDataAction": false,
                          "properties": {
                            "serviceSpecification": {
                              "logSpecifications": [
                                {
                                  "name": "AuditEvent",
                                  "displayName": "Audit Logs",
                                  "blobDuration": "PT1H"
                                },
                                {
                                  "name": "AzurePolicyEvaluationDetails",
                                  "displayName": "Azure Policy Evaluation Details",
                                  "blobDuration": "PT1H"
                                }
                              ]
                            }
                          }
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/providers/Microsoft.Insights/diagnosticSettings/Read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Vault Diagnostic Settings",
                            "operation": "Read diagnostic setting",
                            "description": "Gets the diagnostic setting for the resource"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/providers/Microsoft.Insights/diagnosticSettings/Write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Vault Diagnostic Settings",
                            "operation": "Write diagnostic setting",
                            "description": "Creates or updates the diagnostic setting for the resource"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/privateLinkResources/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Vault",
                            "operation": "Get private link resources",
                            "description": "Get the available private link resources for the specified instance of Key Vault"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/PrivateEndpointConnectionsApproval/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection",
                            "operation": "Approve or reject a Private Endpoint connection",
                            "description": "Approve or reject a connection to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/privateEndpointConnectionProxies/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "View state of Private Endpoint Connection Proxy",
                            "description": "View the state of a connection proxy to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/privateEndpointConnectionProxies/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Change state of Private Endpoint Connection Proxy",
                            "description": "Change the state of a connection proxy to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/privateEndpointConnectionProxies/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Delete a Private Endpoint Connection Proxy",
                            "description": "Delete a connection proxy to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/privateEndpointConnectionProxies/validate/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Validate a Private Endpoint Connection Proxy",
                            "description": "Validate a connection proxy to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/privateEndpointConnections/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection",
                            "operation": "View state of Private Endpoint connection",
                            "description": "View the state of a connection to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/privateEndpointConnections/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection",
                            "operation": "Change state of Private Endpoint connection",
                            "description": "Change the state of a connection to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/privateEndpointConnections/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection",
                            "operation": "Delete a Private Endpoint connection",
                            "description": "Delete a connection to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/deletedVaults/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Soft Deleted Key Vault",
                            "operation": "View Soft Deleted Vaults",
                            "description": "View the properties of soft deleted key vaults"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/locations/deletedVaults/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Soft Deleted Key Vault",
                            "operation": "View Soft Deleted Key Vault",
                            "description": "View the properties of a soft deleted key vault"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/locations/deletedVaults/purge/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Soft Deleted Key Vault",
                            "operation": "Purge Soft Deleted Key Vault",
                            "description": "Purge a soft deleted key vault"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Read Key",
                            "description": "List the keys in a specified vault, or read the current version of a specified key."
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Create Key (if not exist)",
                            "description": "Creates the first version of a new key if it does not exist. If it already exists, then the existing key is returned without any modification. This API does not create subsequent versions, and does not update existing keys."
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/versions/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Version",
                            "operation": "Read Key Version",
                            "description": "List the versions of a specified key, or read the specified version of a key."
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificatecas/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate Issuer",
                            "operation": "Delete Certificate Issuer",
                            "description": "Delete Certificate Issuer"
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificatecas/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate Issuer",
                            "operation": "Read Certificate Issuer",
                            "description": "Read Certificate Issuer"
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificatecas/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate Issuer",
                            "operation": "Write Certificate Issuer",
                            "description": "Write Certificate Issuer"
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificatecontacts/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate Contact",
                            "operation": "Manage Certificate Contact",
                            "description": "Manage Certificate Contact"
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Delete Certificate",
                            "description": "Deletes a certificate. All versions are deleted."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Read Certificate Properties",
                            "description": "List certificates in a specified key vault, or get information about a certificate."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/backup/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Backup Certificate",
                            "description": "Creates the backup file of a certificate. The file can used to restore the certificate in a Key Vault of same subscription. Restrictions may apply."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/purge/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Purge Certificate",
                            "description": "Purges a certificate, making it unrecoverable."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/update/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Update Certificate",
                            "description": "Updates the specified attributes associated with the given certificate."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/create/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Create Certificate",
                            "description": "Creates a new certificate. If the certificate does not exist, the first version is created. Otherwise, a new version is created."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/import/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Import Certificate",
                            "description": "Imports an existing valid certificate containing a private key. The certificate to be imported can be in either PFX or PEM format. If the certificate does not exist in Key Vault, the first version is created with specified content. Otherwise, a new version is created with specified content."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/recover/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Recover Certificate",
                            "description": "Recovers the deleted certificate. The operation performs the reversal of the Delete operation. The operation is applicable in vaults enabled for soft-delete, and must be issued during the retention interval."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/restore/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Restore Certificate",
                            "description": "Restores a certificate and all its versions from a backup file generated by Key Vault."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/certificates/release/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Certificate",
                            "operation": "Release Certificate",
                            "description": "Release a certificate using public part of KEK from attestation token."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Read Key Properties and Public Key",
                            "description": "List keys in the specified vault, or read properties and public material of a key. For asymmetric keys, this operation exposes public key and includes ability to perform public key algorithms such as encrypt and verify signature. Private keys and symmetric keys are never exposed."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/update/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Update Key",
                            "description": "Updates the specified attributes associated with the given key."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/create/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Create Key",
                            "description": "Creates a new key. If the key does not exist, the first version is created. Otherwise, a new version is created with the specified value."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/import/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Import Key",
                            "description": "Imports an externally created key. If the key does not exist, the first version is created with the imported material. Otherwise, a new version is created with the imported material."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/recover/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Recover Key",
                            "description": "Recovers the deleted key. The operation performs the reversal of the Delete operation. The operation is applicable in vaults enabled for soft-delete, and must be issued during the retention interval."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/restore/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Restore Key",
                            "description": "Restores a key and all its versions from a backup file generated by Key Vault."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Delete Key",
                            "description": "Deletes a key. All versions are deleted."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/backup/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Backup Key",
                            "description": "Creates the backup file of a key. The file can used to restore the key in a Key Vault of same subscription. Restrictions may apply."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/purge/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Purge Key",
                            "description": "Purges a key, making it unrecoverable."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/encrypt/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Encrypt with Key",
                            "description": "Encrypts plaintext with a key. Note that if the key is asymmetric, this operation can be performed by principals with read access."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/decrypt/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Decrypt with Key",
                            "description": "Decrypts ciphertext with a key."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/wrap/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Wrap with Key",
                            "description": "Wraps a symmetric key with a Key Vault key. Note that if the Key Vault key is asymmetric, this operation can be performed by principals with read access."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/unwrap/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Unwrap with Key",
                            "description": "Unwraps a symmetric key with a Key Vault key."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/sign/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Sign with Key",
                            "description": "Signs a message digest (hash) with a key."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/verify/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Verify With Key",
                            "description": "Verifies the signature of a message digest (hash) with a key. Note that if the key is asymmetric, this operation can be performed by principals with read access."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/release/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Release a Key",
                            "description": "Release a key using public part of KEK from attestation token."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keys/rotate/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Rotate Key",
                            "description": "Creates a new version of an existing key (with the same parameters)."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keyrotationpolicies/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Rotation Policy",
                            "operation": "Read Key Rotation Policy",
                            "description": "Retrieves the rotation policy of a given key."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/keyrotationpolicies/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Rotation Policy",
                            "operation": "Write Key Rotation Policy",
                            "description": "Updates the rotation policy of a given key."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Read Secret Properties",
                            "description": "View the properties of a secret, but not its value."
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Write Secret",
                            "description": "Creates a new secret or updates the value of an existing secret."
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Delete Secret",
                            "description": "Deletes a secret. All versions are deleted."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/backup/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Backup Secret",
                            "description": "Creates the backup file of a secret. The file can used to restore the secret in a Key Vault of same subscription. Restrictions may apply."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/purge/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Purge Secret",
                            "description": "Purges a secret, making it unrecoverable."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/update/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Update Secret",
                            "description": "Updates the specified attributes associated with the given secret."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/recover/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Recover Secret",
                            "description": "Recovers the deleted secret. The operation performs the reversal of the Delete operation. The operation is applicable in vaults enabled for soft-delete, and must be issued during the retention interval."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/restore/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Restore Secret",
                            "description": "Restores a secret and all its versions from a backup file generated by Key Vault."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/readMetadata/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "List or Read Secret Properties",
                            "description": "List or view the properties of a secret, but not its value."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/getSecret/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Get Secret",
                            "description": "Gets the value of a secret."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/secrets/setSecret/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Secret",
                            "operation": "Set Secret",
                            "description": "Sets the value of a secret. If the secret does not exist, the first version is created. Otherwise, a new version is created with the specified value."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Read Managed Storage Account",
                            "description": "Read definition of managed storage accounts."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/set/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Set Managed Storage Account",
                            "description": "Creates or updates the definition of a managed storage account."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Delete Managed Storage Account",
                            "description": "Delete the definition of a managed storage account."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/backup/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Backup Managed Storage Account",
                            "description": "Creates a backup file of the definition of a managed storage account and its SAS (Shared Access Signature)."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/purge/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Purge Managed Storage Account or SAS",
                            "description": "Purge the soft-deleted definition of a managed storage account or SAS (Shared Access Signature)."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/regeneratekey/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Regenerate Key of Managed Storage Account",
                            "description": "Regenerate the access key of a managed storage account."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/recover/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Recover Managed Storage Account or SAS",
                            "description": "Recover the soft-deleted definition of a managed storage account or SAS (Shared Access Signature)."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/restore/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Restore Managed Storage Account",
                            "description": "Restores the definition of a managed storage account and its SAS (Shared Access Signature) from a backup file generated by Key Vault."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/sas/set/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Set SAS Definition for Managed Storage Account",
                            "description": "Creates or updates the SAS (Shared Access Signature) definition for a managed storage account."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/sas/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Delete SAS Definition for Managed Storage Account",
                            "description": "Delete the SAS (Shared Access Signature) definition for a managed storage account."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/storageaccounts/sas/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Storage Account",
                            "operation": "Read SAS Definition for Managed Storage Account",
                            "description": "Read the SAS (Shared Access Signature) definition for a managed storage account."
                          },
                          "isDataAction": true
                        },
                        {
                          "name": "Microsoft.KeyVault/hsmPools/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "HSM pool",
                            "operation": "View HSM pool",
                            "description": "View the properties of an HSM pool"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/hsmPools/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "HSM pool",
                            "operation": "Create or Update HSM pool",
                            "description": "Create a new HSM pool of update the properties of an existing HSM pool"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/hsmPools/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "HSM pool",
                            "operation": "Delete HSM pool",
                            "description": "Delete an HSM pool"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/hsmPools/joinVault/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "HSM pool",
                            "operation": "Join KeyVault to HSM pool",
                            "description": "Join a key vault to an HSM pool"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/eventGridFilters/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "EventGrid Subscription for Key Vault",
                            "operation": "View EventGrid Subscription for Key Vault notification",
                            "description": "Notifies Microsoft.KeyVault that an EventGrid Subscription for Key Vault is being viewed"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/eventGridFilters/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "EventGrid Subscription for Key Vault",
                            "operation": "Create EventGrid Subscription for Key Vault notification",
                            "description": "Notifies Microsoft.KeyVault that a new EventGrid Subscription for Key Vault is being created"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/vaults/eventGridFilters/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "EventGrid Subscription for Key Vault",
                            "operation": "Delete EventGrid Subscription for Key Vault notification",
                            "description": "Notifies Microsoft.KeyVault that an EventGrid Subscription for Key Vault is being deleted"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/managedHSMs/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM",
                            "operation": "View Managed HSM",
                            "description": "View the properties of a Managed HSM"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/managedHSMs/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM",
                            "operation": "Update Managed HSM",
                            "description": "Create a new Managed HSM or update the properties of an existing Managed HSM"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/managedHSMs/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM",
                            "operation": "Delete Managed HSM",
                            "description": "Delete a Managed HSM"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/providers/Microsoft.Insights/logDefinitions/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Hsm Log Definition",
                            "operation": "Read log definition",
                            "description": "Gets the available logs for a Managed HSM"
                          },
                          "isDataAction": false,
                          "properties": {
                            "serviceSpecification": {
                              "logSpecifications": [
                                {
                                  "name": "AuditEvent",
                                  "displayName": "Audit Logs",
                                  "blobDuration": "PT1H"
                                }
                              ]
                            }
                          }
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/providers/Microsoft.Insights/diagnosticSettings/Read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM Diagnostic Settings",
                            "operation": "Read diagnostic setting",
                            "description": "Gets the diagnostic setting for the resource"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/providers/Microsoft.Insights/diagnosticSettings/Write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM Diagnostic Settings",
                            "operation": "Write diagnostic setting",
                            "description": "Creates or updates the diagnostic setting for the resource"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/privateLinkResources/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM",
                            "operation": "Get private link resources",
                            "description": "Get the available private link resources for the specified instance of Managed HSM."
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/PrivateEndpointConnectionsApproval/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection",
                            "operation": "Approve or reject a Private Endpoint connection",
                            "description": "Approve or reject a connection to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/privateEndpointConnectionProxies/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "View state of Private Endpoint Connection Proxy",
                            "description": "View the state of a connection proxy to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/privateEndpointConnectionProxies/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Change state of Private Endpoint Connection Proxy",
                            "description": "Change the state of a connection proxy to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/privateEndpointConnectionProxies/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Delete a Private Endpoint Connection Proxy",
                            "description": "Delete a connection proxy to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/privateEndpointConnectionProxies/validate/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Validate a Private Endpoint Connection Proxy",
                            "description": "Validate a connection proxy to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/privateEndpointConnections/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection",
                            "operation": "View state of Private Endpoint connection",
                            "description": "View the state of a connection to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/privateEndpointConnections/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection",
                            "operation": "Change state of Private Endpoint connection",
                            "description": "Change the state of a connection to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/privateEndpointConnections/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Private Endpoint Connection",
                            "operation": "Delete a Private Endpoint connection",
                            "description": "Delete a connection to a Private Endpoint resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/locations/managedHsmOperationResults/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed Hsm long running operation result",
                            "operation": "Check Operation Result",
                            "description": "Check the result of a long run operation"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/managedHSMs/providers/Microsoft.Insights/metricDefinitions/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM Metric Definition",
                            "operation": "Read metric definition",
                            "description": "Gets the available metrics for a key vault"
                          },
                          "isDataAction": false,
                          "properties": {
                            "serviceSpecification": {
                              "metricSpecifications": [
                                {
                                  "name": "ServiceApiHit",
                                  "displayName": "Total Service Api Hits",
                                  "displayDescription": "Number of total service api hits",
                                  "unit": "Count",
                                  "aggregationType": "Count",
                                  "dimensions": [
                                    {
                                      "name": "ActivityType",
                                      "displayName": "Activity Type",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "ActivityName",
                                      "displayName": "Activity Name",
                                      "toBeExportedForShoebox": true
                                    }
                                  ],
                                  "fillGapWithZero": true
                                },
                                {
                                  "name": "ServiceApiLatency",
                                  "displayName": "Overall Service Api Latency",
                                  "displayDescription": "Overall latency of service api requests",
                                  "unit": "Milliseconds",
                                  "aggregationType": "Average",
                                  "dimensions": [
                                    {
                                      "name": "ActivityType",
                                      "displayName": "Activity Type",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "ActivityName",
                                      "displayName": "Activity Name",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCode",
                                      "displayName": "Status Code",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCodeClass",
                                      "displayName": "Status Code Class",
                                      "toBeExportedForShoebox": true
                                    }
                                  ],
                                  "fillGapWithZero": false,
                                  "internalMetricName": "ServiceApiDurating"
                                },
                                {
                                  "name": "ServiceApiResult",
                                  "displayName": "Total Service Api Results",
                                  "displayDescription": "Gets the available metrics for a Managed HSM pool",
                                  "unit": "Count",
                                  "aggregationType": "Count",
                                  "dimensions": [
                                    {
                                      "name": "ActivityType",
                                      "displayName": "Activity Type",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "ActivityName",
                                      "displayName": "Activity Name",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCode",
                                      "displayName": "Status Code",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCodeClass",
                                      "displayName": "Status Code Class",
                                      "toBeExportedForShoebox": true
                                    }
                                  ],
                                  "fillGapWithZero": true
                                },
                                {
                                  "name": "Availability",
                                  "displayName": "Overall Vault Availability",
                                  "displayDescription": "Vault requests availability",
                                  "unit": "Percent",
                                  "aggregationType": "Average",
                                  "dimensions": [
                                    {
                                      "name": "ActivityType",
                                      "displayName": "Activity Type",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "ActivityName",
                                      "displayName": "Activity Name",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCode",
                                      "displayName": "Status Code",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCodeClass",
                                      "displayName": "Status Code Class",
                                      "toBeExportedForShoebox": true
                                    }
                                  ],
                                  "fillGapWithZero": false,
                                  "internalMetricName": "ServiceApiAvailability"
                                }
                              ]
                            }
                          }
                        },
                        {
                          "name": "Microsoft.KeyVault/managedHSMs/keys/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Read Key",
                            "description": "List the keys in a specified managed hsm, or read the current version of a specified key."
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/managedHSMs/keys/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key",
                            "operation": "Create Key (if not exist)",
                            "description": "Creates the first version of a new key if it does not exist. If it already exists, then the existing key is returned without any modification. This API does not create subsequent versions, and does not update existing keys."
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/managedHSMs/keys/versions/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Version",
                            "operation": "Read Key Version",
                            "description": "List the versions of a specified key, or read the specified version of a key."
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/deletedManagedHsms/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM",
                            "operation": "View Soft Deleted Managed Hsms",
                            "description": "View the properties of a deleted managed hsm"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/locations/deletedManagedHsms/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM",
                            "operation": "View Soft Deleted Managed Hsms",
                            "description": "View the properties of a deleted managed hsm"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/locations/deletedManagedHsms/purge/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM",
                            "operation": "Purge Soft Deleted Managed Hsm",
                            "description": "Purge a soft deleted managed hsm"
                          },
                          "isDataAction": false
                        },
                        {
                          "name": "Microsoft.KeyVault/locations/deletedManagedHsms/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Managed HSM",
                            "operation": "Purge Soft Deleted Managed Hsm",
                            "description": "Purge a soft deleted managed hsm"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/providers/Microsoft.Insights/metricDefinitions/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Key Vault Metric Definition",
                            "operation": "Read metric definition",
                            "description": "Gets the available metrics for a key vault"
                          },
                          "isDataAction": false,
                          "properties": {
                            "serviceSpecification": {
                              "metricSpecifications": [
                                {
                                  "name": "ServiceApiHit",
                                  "displayName": "Total Service Api Hits",
                                  "displayDescription": "Number of total service api hits",
                                  "unit": "Count",
                                  "aggregationType": "Count",
                                  "dimensions": [
                                    {
                                      "name": "ActivityType",
                                      "displayName": "Activity Type",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "ActivityName",
                                      "displayName": "Activity Name",
                                      "toBeExportedForShoebox": true
                                    }
                                  ],
                                  "fillGapWithZero": true
                                },
                                {
                                  "name": "ServiceApiLatency",
                                  "displayName": "Overall Service Api Latency",
                                  "displayDescription": "Overall latency of service api requests",
                                  "unit": "Milliseconds",
                                  "aggregationType": "Average",
                                  "dimensions": [
                                    {
                                      "name": "ActivityType",
                                      "displayName": "Activity Type",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "ActivityName",
                                      "displayName": "Activity Name",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCode",
                                      "displayName": "Status Code",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCodeClass",
                                      "displayName": "Status Code Class",
                                      "toBeExportedForShoebox": true
                                    }
                                  ],
                                  "fillGapWithZero": false
                                },
                                {
                                  "name": "ServiceApiResult",
                                  "displayName": "Total Service Api Results",
                                  "displayDescription": "Number of total service api results",
                                  "unit": "Count",
                                  "aggregationType": "Count",
                                  "dimensions": [
                                    {
                                      "name": "ActivityType",
                                      "displayName": "Activity Type",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "ActivityName",
                                      "displayName": "Activity Name",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCode",
                                      "displayName": "Status Code",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCodeClass",
                                      "displayName": "Status Code Class",
                                      "toBeExportedForShoebox": true
                                    }
                                  ],
                                  "fillGapWithZero": true
                                },
                                {
                                  "name": "SaturationShoebox",
                                  "displayName": "Overall Vault Saturation",
                                  "displayDescription": "Vault capacity used",
                                  "unit": "Percent",
                                  "aggregationType": "Average",
                                  "supportedAggregationTypes": [
                                    "Average"
                                  ],
                                  "lockAggregationType": "Average",
                                  "dimensions": [
                                    {
                                      "name": "ActivityType",
                                      "displayName": "Activity Type",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "ActivityName",
                                      "displayName": "Activity Name",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "TransactionType",
                                      "displayName": "Transaction Type",
                                      "toBeExportedForShoebox": true
                                    }
                                  ],
                                  "fillGapWithZero": false
                                },
                                {
                                  "name": "Availability",
                                  "displayName": "Overall Vault Availability",
                                  "displayDescription": "Vault requests availability",
                                  "unit": "Percent",
                                  "aggregationType": "Average",
                                  "dimensions": [
                                    {
                                      "name": "ActivityType",
                                      "displayName": "Activity Type",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "ActivityName",
                                      "displayName": "Activity Name",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCode",
                                      "displayName": "Status Code",
                                      "toBeExportedForShoebox": true
                                    },
                                    {
                                      "name": "StatusCodeClass",
                                      "displayName": "Status Code Class",
                                      "toBeExportedForShoebox": true
                                    }
                                  ],
                                  "fillGapWithZero": false
                                }
                              ]
                            }
                          }
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/networkSecurityPerimeterAssociationProxies/delete",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Network Security Perimeter Association Proxy",
                            "operation": "Delete a Network Security Perimeter Association Proxy",
                            "description": "Delete an association proxy to a Network Security Perimeter resource of Microsoft.Network provider."
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/locations/notifyNetworkSecurityPerimeterUpdatesAvailable/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Network Security Perimeter",
                            "operation": "Check the Network Security Perimeter for configuration updates.",
                            "description": "Check if the configuration of the Network Security Perimeter needs updating."
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/networkSecurityPerimeterAssociationProxies/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Network Security Perimeter Association Proxy",
                            "operation": "Delete a Network Security Perimeter Association Proxy",
                            "description": "Delete an association proxy to a Network Security Perimeter resource of Microsoft.Network provider."
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/networkSecurityPerimeterAssociationProxies/write",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Network Security Perimeter Association Proxy",
                            "operation": "Change state of Network Security Perimeter Association",
                            "description": "Change the state of an association to a Network Security Perimeter resource of Microsoft.Network provider"
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/networkSecurityPerimeterConfigurations/read",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Network Security Perimeter Configuration",
                            "operation": "Read Network Security Perimeter configuration ",
                            "description": "Read the Network Security Perimeter configuration stored in a vault."
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/networkSecurityPerimeterConfigurations/reconcile/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Network Security Perimeter Configuration",
                            "operation": "Reconcile Network Security Perimeter configuration ",
                            "description": "Reconcile the Network Security Perimeter configuration stored in a vault with NRP's (Microsoft.Network Resource Provider) copy."
                          },
                          "isDataAction": false
                        },
                        {
                          "origin": "system",
                          "name": "Microsoft.KeyVault/vaults/joinPerimeter/action",
                          "display": {
                            "provider": "Microsoft Key Vault",
                            "resource": "Network Security Perimeter Configuration",
                            "operation": "Action to join the Network Security Perimeter",
                            "description": "Action to join the Network Security Perimeter, used by linked access checks by NRP."
                          },
                          "isDataAction": false
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Vaults_CheckNameAvailability",
          "method": "POST",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/checkNameAvailability",
          "phase": "preflight-discovery",
          "resourceType": "Microsoft.KeyVault/checkNameAvailability",
          "scope": "subscription",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "routes.tsp:72",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/routes.tsp#L72",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 1,
                "exercised": 1
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 2,
                "exercised": 2
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "name",
              "in": "body",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "type",
              "in": "body",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "Microsoft.KeyVault/vaults"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "POST",
              "status": 200,
              "durationMs": 932,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/checkNameAvailability?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Vaults_CheckNameAvailability_available-name",
              "content": {
                "title": "Vaults_CheckNameAvailability (available-name)",
                "operationId": "Vaults_CheckNameAvailability",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "vaultName": {
                    "name": "bbxkv-e19e0d",
                    "type": "Microsoft.KeyVault/vaults"
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "nameAvailable": true
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Vaults_List",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resources",
          "phase": "list",
          "resourceType": "Microsoft.Resources/subscriptions",
          "scope": "subscription",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "failed_service_error",
          "attempts": 1,
          "lastHttpStatus": 400,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "routes.tsp:42",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/routes.tsp#L42",
          "discrepancyCount": 0,
          "blockerReason": "HTTP 400: {\"error\":{\"code\":\"InvalidApiVersionParameter\",\"message\":\"The api-version '2026-06-01-preview' is invalid. The supported versions are '2026-10-01-preview,2026-06-01,2025-04-01,2025-03-01,2024-10-01-preview,2024-11-01,2024-08-01,2024-07-01,20",
          "parameterStats": {
            "total": 4,
            "exercised": 2,
            "percent": 50,
            "requiredTotal": 3,
            "requiredExercised": 2,
            "requiredPercent": 66.7,
            "optionalTotal": 1,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 1,
                "exercised": 1
              },
              "query": {
                "total": 3,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "$filter",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "$top",
              "in": "query",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": false
            },
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 400,
              "durationMs": 270,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resources?api-version=2026-06-01-preview"
            }
          ],
          "examples": []
        },
        {
          "operationId": "ManagedHsms_CreateOrUpdate",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}",
          "phase": "create",
          "resourceType": "Microsoft.KeyVault/managedHSMs",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 202,
          "observedLro": {
            "detected": true,
            "pollCount": 77,
            "pollingHeaderUsed": "location",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "ManagedHsm.tsp:63",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L63",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 28,
            "exercised": 14,
            "percent": 50,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 24,
            "optionalExercised": 10,
            "optionalPercent": 41.7,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 24,
                "exercised": 10
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            },
            {
              "name": "properties.tenantId",
              "in": "body",
              "required": false,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "11111111-1111-1111-1111-111111111111"
            },
            {
              "name": "properties.initialAdminObjectIds",
              "in": "body",
              "required": false,
              "type": "string[]",
              "secret": false,
              "exercised": true,
              "sampleValue": "[\"00000000-0000-0000-0000-000000000001\"]"
            },
            {
              "name": "properties.enableSoftDelete",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "true"
            },
            {
              "name": "properties.softDeleteRetentionInDays",
              "in": "body",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": true,
              "sampleValue": "7"
            },
            {
              "name": "properties.enablePurgeProtection",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "false"
            },
            {
              "name": "properties.createMode",
              "in": "body",
              "required": false,
              "type": "CreateMode",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.bypass",
              "in": "body",
              "required": false,
              "type": "NetworkRuleBypassOptions",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.defaultAction",
              "in": "body",
              "required": false,
              "type": "NetworkRuleAction",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules",
              "in": "body",
              "required": false,
              "type": "MhsmipRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules[].value",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.serviceTags",
              "in": "body",
              "required": false,
              "type": "MhsmServiceTagRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.serviceTags[].tag",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules",
              "in": "body",
              "required": false,
              "type": "MhsmVirtualNetworkRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules[].id",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.regions",
              "in": "body",
              "required": false,
              "type": "MhsmGeoReplicatedRegion[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.regions[].name",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.regions[].isPrimary",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.publicNetworkAccess",
              "in": "body",
              "required": false,
              "type": "PublicNetworkAccess",
              "secret": false,
              "exercised": true,
              "sampleValue": "Enabled"
            },
            {
              "name": "sku.family",
              "in": "body",
              "required": false,
              "type": "ManagedHsmSkuFamily",
              "secret": false,
              "exercised": true,
              "sampleValue": "B"
            },
            {
              "name": "sku.name",
              "in": "body",
              "required": false,
              "type": "ManagedHsmSkuNameV2",
              "secret": false,
              "exercised": true,
              "sampleValue": "Standard_B1"
            },
            {
              "name": "identity.type",
              "in": "body",
              "required": false,
              "type": "ManagedServiceIdentityType",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.userAssignedIdentities",
              "in": "body",
              "required": false,
              "type": "Record\u003cunion\u003e",
              "secret": false,
              "exercised": false
            },
            {
              "name": "location",
              "in": "body",
              "required": false,
              "type": "azureLocation",
              "secret": false,
              "exercised": true,
              "sampleValue": "eastus2"
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"purpose\":\"arm-blackbox\",\"run\":\"e19e0d\"}"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 202,
              "durationMs": 4335,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 643,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334361906508722\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 946,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334361963366130\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1299,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362022661633\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 725,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362086059159\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 691,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362143218327\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 601,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362200361514\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 570,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362256444550\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 516,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362312137960\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 732,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362367527163\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 650,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362425001753\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 555,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362481546000\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 613,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362536980892\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 578,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362593269905\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 622,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362649072349\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 633,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362705492558\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 786,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362761728488\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 676,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362819845442\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 592,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362876574182\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 685,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362932540959\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 595,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334362989521911\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 645,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363045622724\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 689,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363102161681\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 662,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363159082922\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 690,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363215803690\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 613,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363272594158\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 746,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363328917209\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 630,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363386422848\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 596,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363442944060\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 670,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363498773630\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 575,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363555616979\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 631,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363611485752\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 578,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363667808109\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 698,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363723760140\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 582,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363780722480\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 625,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363836608775\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 836,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363893017163\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 689,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334363951348298\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 590,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364008302446\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1460,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364064248628\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 610,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364128951593\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 727,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364185156856\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 553,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364242529784\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 705,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364298195998\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 665,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364355427771\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 749,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364412043438\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 841,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364469750191\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 787,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364528143529\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 619,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364586167398\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 587,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364642528511\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 712,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364698455122\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 564,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364755584433\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 574,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364811176590\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 557,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364866943339\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 897,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364922742782\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 667,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334364981860132\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 588,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365038492201\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1031,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365094517659\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 670,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365154962968\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 659,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365211692226\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 605,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365268487659\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 605,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365324611913\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 663,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365380727170\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 676,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365437474357\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 718,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365494403062\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 684,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365551646144\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 605,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365608525485\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 927,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365664581767\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 618,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365724014596\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 691,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365780267969\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 607,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365837377320\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 609,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365893617675\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 740,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334365949800322\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1606,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334366007340257\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 645,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334366073475308\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 662,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334366130125750\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 639,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334366186688823\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 664,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334366243250394\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_CreateOrUpdate_standard-b1",
              "content": {
                "title": "ManagedHsms_CreateOrUpdate (standard-b1)",
                "operationId": "ManagedHsms_CreateOrUpdate",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d",
                  "parameters": {
                    "location": "eastus2",
                    "tags": {
                      "purpose": "arm-blackbox",
                      "run": "e19e0d"
                    },
                    "sku": {
                      "family": "B",
                      "name": "Standard_B1"
                    },
                    "properties": {
                      "tenantId": "11111111-1111-1111-1111-111111111111",
                      "initialAdminObjectIds": [
                        "00000000-0000-0000-0000-000000000001"
                      ],
                      "enableSoftDelete": true,
                      "softDeleteRetentionInDays": 7,
                      "enablePurgeProtection": false,
                      "publicNetworkAccess": "Enabled"
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "sku": {
                        "family": "B",
                        "name": "Standard_B1"
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d",
                      "name": "bbxmhsm-e19e0d",
                      "type": "Microsoft.KeyVault/managedHSMs",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox",
                        "run": "e19e0d"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-12-21T07:49:47.026Z",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-12-21T07:49:47.026Z"
                      },
                      "properties": {
                        "tenantId": "11111111-1111-1111-1111-111111111111",
                        "hsmUri": "https://bbxmhsm-e19e0d.managedhsm.azure.net/",
                        "initialAdminObjectIds": [
                          "00000000-0000-0000-0000-000000000001"
                        ],
                        "enableSoftDelete": true,
                        "softDeleteRetentionInDays": 7,
                        "enablePurgeProtection": false,
                        "provisioningState": "Succeeded",
                        "statusMessage": "The Managed HSM is provisioned and ready to use.",
                        "networkAcls": {
                          "bypass": "AzureServices",
                          "defaultAction": "Allow",
                          "ipRules": [],
                          "virtualNetworkRules": [],
                          "serviceTags": []
                        },
                        "publicNetworkAccess": "Enabled",
                        "regions": [],
                        "securityDomainProperties": {
                          "activationStatus": "NotActivated",
                          "activationStatusMessage": "Your HSM has been provisioned, but cannot be used for cryptographic operations until it is activated. To activate the HSM, download the security domain."
                        }
                      }
                    }
                  },
                  "202": {
                    "headers": {
                      "location": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/d5dc08e3-edb5-4ff9-8c86-0f058d87b596?api-version=2026-06-01-preview\u0026t=639334361906508722\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200",
                "202"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Vaults_CreateOrUpdate",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}",
          "phase": "create",
          "resourceType": "Microsoft.KeyVault/vaults",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 2,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": true,
            "pollCount": 3,
            "pollingHeaderUsed": "resource-get",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "Vault.tsp:77",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L77",
          "discrepancyCount": 2,
          "parameterStats": {
            "total": 37,
            "exercised": 15,
            "percent": 40.5,
            "requiredTotal": 8,
            "requiredExercised": 8,
            "requiredPercent": 100,
            "optionalTotal": 29,
            "optionalExercised": 7,
            "optionalPercent": 24.1,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 33,
                "exercised": 11
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "location",
              "in": "body",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "eastus2"
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"purpose\":\"arm-blackbox\",\"run\":\"e19e0d\"}"
            },
            {
              "name": "properties.tenantId",
              "in": "body",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "11111111-1111-1111-1111-111111111111"
            },
            {
              "name": "properties.sku.family",
              "in": "body",
              "required": true,
              "type": "SkuFamily",
              "secret": false,
              "exercised": true,
              "sampleValue": "A"
            },
            {
              "name": "properties.sku.name",
              "in": "body",
              "required": true,
              "type": "SkuName",
              "secret": false,
              "exercised": true,
              "sampleValue": "standard"
            },
            {
              "name": "properties.accessPolicies",
              "in": "body",
              "required": false,
              "type": "AccessPolicyEntry[]",
              "secret": false,
              "exercised": true,
              "sampleValue": "[]"
            },
            {
              "name": "properties.accessPolicies[].tenantId",
              "in": "body",
              "required": false,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].objectId",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].applicationId",
              "in": "body",
              "required": false,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.keys",
              "in": "body",
              "required": false,
              "type": "KeyPermissions[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.secrets",
              "in": "body",
              "required": false,
              "type": "SecretPermissions[]",
              "secret": true,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.certificates",
              "in": "body",
              "required": false,
              "type": "CertificatePermissions[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.storage",
              "in": "body",
              "required": false,
              "type": "StoragePermissions[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.vaultUri",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enabledForDeployment",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enabledForDiskEncryption",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enabledForTemplateDeployment",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enableSoftDelete",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "true"
            },
            {
              "name": "properties.softDeleteRetentionInDays",
              "in": "body",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": true,
              "sampleValue": "7"
            },
            {
              "name": "properties.enableRbacAuthorization",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "true"
            },
            {
              "name": "properties.createMode",
              "in": "body",
              "required": false,
              "type": "CreateMode",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enablePurgeProtection",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "false"
            },
            {
              "name": "properties.networkAcls.bypass",
              "in": "body",
              "required": false,
              "type": "NetworkRuleBypassOptions",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.defaultAction",
              "in": "body",
              "required": false,
              "type": "NetworkRuleAction",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules",
              "in": "body",
              "required": false,
              "type": "IPRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules[].value",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules",
              "in": "body",
              "required": false,
              "type": "VirtualNetworkRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules[].id",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules[].ignoreMissingVnetServiceEndpoint",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.provisioningState",
              "in": "body",
              "required": false,
              "type": "VaultProvisioningState",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.publicNetworkAccess",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "enabled"
            },
            {
              "name": "properties.tokenBindingParameters.mode",
              "in": "body",
              "required": false,
              "type": "TokenBindingMode",
              "secret": true,
              "exercised": false
            },
            {
              "name": "properties.tokenBindingParameters.minimumTokenBindingStrength",
              "in": "body",
              "required": false,
              "type": "TokenBindingStrength",
              "secret": true,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 200,
              "durationMs": 2060,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 386,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 309,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 325,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Vaults_CreateOrUpdate_standard-rbac-retry",
              "content": {
                "title": "Vaults_CreateOrUpdate (standard-rbac-retry)",
                "operationId": "Vaults_CreateOrUpdate",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "parameters": {
                    "location": "eastus2",
                    "tags": {
                      "purpose": "arm-blackbox",
                      "run": "e19e0d"
                    },
                    "properties": {
                      "tenantId": "11111111-1111-1111-1111-111111111111",
                      "sku": {
                        "family": "A",
                        "name": "standard"
                      },
                      "accessPolicies": [],
                      "enableRbacAuthorization": true,
                      "enableSoftDelete": true,
                      "softDeleteRetentionInDays": 7,
                      "publicNetworkAccess": "enabled"
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d",
                      "name": "bbxkv-e19e0d",
                      "type": "Microsoft.KeyVault/vaults",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox",
                        "run": "e19e0d"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-12-21T07:48:58.642Z",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-12-21T07:48:58.642Z"
                      },
                      "properties": {
                        "sku": {
                          "family": "A",
                          "name": "standard"
                        },
                        "tenantId": "11111111-1111-1111-1111-111111111111",
                        "accessPolicies": [],
                        "enabledForDeployment": false,
                        "enabledForDiskEncryption": false,
                        "enabledForTemplateDeployment": false,
                        "enableSoftDelete": true,
                        "softDeleteRetentionInDays": 7,
                        "enableRbacAuthorization": true,
                        "vaultUri": "https://bbxkv-e19e0d.vault.azure.net/",
                        "provisioningState": "Succeeded",
                        "publicNetworkAccess": "Enabled"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "201"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [201] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "ManagedHsms_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}",
          "phase": "read",
          "resourceType": "Microsoft.KeyVault/managedHSMs",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 2,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0,
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "ManagedHsm.tsp:52",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L52",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 32,
            "exercised": 4,
            "percent": 12.5,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 28,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 28,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            },
            {
              "name": "identity",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.type",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.userAssignedIdentities",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "location",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enablePurgeProtection",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enableSoftDelete",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.initialAdminObjectIds",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.bypass",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.defaultAction",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.serviceTags",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.publicNetworkAccess",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.regions",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.softDeleteRetentionInDays",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.tenantId",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "sku",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "sku.family",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "sku.name",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.createdAt",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.createdBy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.createdByType",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.lastModifiedAt",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.lastModifiedBy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.lastModifiedByType",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 599,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_Get",
              "content": {
                "title": "ManagedHsms_Get",
                "operationId": "ManagedHsms_Get",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "sku": {
                        "family": "B",
                        "name": "Standard_B1"
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d",
                      "name": "bbxmhsm-e19e0d",
                      "type": "Microsoft.KeyVault/managedHSMs",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox",
                        "run": "e19e0d"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-12-21T07:49:47.026Z",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-12-21T07:49:47.026Z"
                      },
                      "properties": {
                        "tenantId": "11111111-1111-1111-1111-111111111111",
                        "hsmUri": "https://bbxmhsm-e19e0d.managedhsm.azure.net/",
                        "initialAdminObjectIds": [
                          "00000000-0000-0000-0000-000000000001"
                        ],
                        "enableSoftDelete": true,
                        "softDeleteRetentionInDays": 7,
                        "enablePurgeProtection": false,
                        "provisioningState": "Succeeded",
                        "statusMessage": "The Managed HSM is provisioned and ready to use.",
                        "networkAcls": {
                          "bypass": "AzureServices",
                          "defaultAction": "Allow",
                          "ipRules": [],
                          "virtualNetworkRules": [],
                          "serviceTags": []
                        },
                        "publicNetworkAccess": "Enabled",
                        "regions": [],
                        "securityDomainProperties": {
                          "activationStatus": "NotActivated",
                          "activationStatusMessage": "Your HSM has been provisioned, but cannot be used for cryptographic operations until it is activated. To activate the HSM, download the security domain."
                        }
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "204"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [204] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "Vaults_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}",
          "phase": "read",
          "resourceType": "Microsoft.KeyVault/vaults",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 2,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0,
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "Vault.tsp:72",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L72",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 30,
            "exercised": 4,
            "percent": 13.3,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 26,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 26,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "location",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enablePurgeProtection",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enableRbacAuthorization",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enableSoftDelete",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enabledForDeployment",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enabledForDiskEncryption",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enabledForTemplateDeployment",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.bypass",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.defaultAction",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.provisioningState",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.publicNetworkAccess",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.sku",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.sku.family",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.sku.name",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.softDeleteRetentionInDays",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.tenantId",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.tokenBindingParameters",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": true,
              "exercised": false
            },
            {
              "name": "properties.tokenBindingParameters.minimumTokenBindingStrength",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": true,
              "exercised": false
            },
            {
              "name": "properties.tokenBindingParameters.mode",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.vaultUri",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 124,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Vaults_Get",
              "content": {
                "title": "Vaults_Get",
                "operationId": "Vaults_Get",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d",
                      "name": "bbxkv-e19e0d",
                      "type": "Microsoft.KeyVault/vaults",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox",
                        "run": "e19e0d"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-12-21T07:48:58.642Z",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-12-21T07:48:58.642Z"
                      },
                      "properties": {
                        "sku": {
                          "family": "A",
                          "name": "standard"
                        },
                        "tenantId": "11111111-1111-1111-1111-111111111111",
                        "accessPolicies": [],
                        "enabledForDeployment": false,
                        "enabledForDiskEncryption": false,
                        "enabledForTemplateDeployment": false,
                        "enableSoftDelete": true,
                        "softDeleteRetentionInDays": 7,
                        "enableRbacAuthorization": true,
                        "vaultUri": "https://bbxkv-e19e0d.vault.azure.net/",
                        "provisioningState": "Succeeded",
                        "publicNetworkAccess": "Enabled"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsms_ListByResourceGroup",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/managedHSMs",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "ManagedHsm.tsp:109",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L109",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 3,
            "percent": 75,
            "requiredTotal": 3,
            "requiredExercised": 3,
            "requiredPercent": 100,
            "optionalTotal": 1,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 2,
                "exercised": 2
              },
              "query": {
                "total": 2,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "$top",
              "in": "query",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 474,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_ListByResourceGroup",
              "content": {
                "title": "ManagedHsms_ListByResourceGroup",
                "operationId": "ManagedHsms_ListByResourceGroup",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "sku": {
                            "family": "B",
                            "name": "Standard_B1"
                          },
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d",
                          "name": "bbxmhsm-e19e0d",
                          "type": "Microsoft.KeyVault/managedHSMs",
                          "location": "eastus2",
                          "tags": {
                            "purpose": "arm-blackbox",
                            "run": "e19e0d"
                          },
                          "systemData": {
                            "createdBy": "user@contoso.com",
                            "createdByType": "User",
                            "createdAt": "2026-12-21T07:49:47.026Z",
                            "lastModifiedBy": "user@contoso.com",
                            "lastModifiedByType": "User",
                            "lastModifiedAt": "2026-12-21T07:49:47.026Z"
                          },
                          "properties": {
                            "tenantId": "11111111-1111-1111-1111-111111111111",
                            "hsmUri": "https://bbxmhsm-e19e0d.managedhsm.azure.net/",
                            "initialAdminObjectIds": [
                              "00000000-0000-0000-0000-000000000001"
                            ],
                            "enableSoftDelete": true,
                            "softDeleteRetentionInDays": 7,
                            "enablePurgeProtection": false,
                            "provisioningState": "Succeeded",
                            "statusMessage": "The Managed HSM is provisioned and ready to use.",
                            "networkAcls": {
                              "bypass": "AzureServices",
                              "defaultAction": "Allow",
                              "ipRules": [],
                              "virtualNetworkRules": [],
                              "serviceTags": []
                            },
                            "publicNetworkAccess": "Enabled",
                            "regions": [],
                            "securityDomainProperties": {
                              "activationStatus": "NotActivated",
                              "activationStatusMessage": "Your HSM has been provisioned, but cannot be used for cryptographic operations until it is activated. To activate the HSM, download the security domain."
                            }
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsms_ListBySubscription",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/managedHSMs",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/managedHSMs",
          "scope": "subscription",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "ManagedHsm.tsp:124",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L124",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 3,
            "exercised": 2,
            "percent": 66.7,
            "requiredTotal": 2,
            "requiredExercised": 2,
            "requiredPercent": 100,
            "optionalTotal": 1,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 1,
                "exercised": 1
              },
              "query": {
                "total": 2,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "$top",
              "in": "query",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 456,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/managedHSMs?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_ListBySubscription",
              "content": {
                "title": "ManagedHsms_ListBySubscription",
                "operationId": "ManagedHsms_ListBySubscription",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "sku": {
                            "family": "B",
                            "name": "Standard_B1"
                          },
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d",
                          "name": "bbxmhsm-e19e0d",
                          "type": "Microsoft.KeyVault/managedHSMs",
                          "location": "eastus2",
                          "tags": {
                            "purpose": "arm-blackbox",
                            "run": "e19e0d"
                          },
                          "systemData": {
                            "createdBy": "user@contoso.com",
                            "createdByType": "User",
                            "createdAt": "2026-12-21T07:49:47.026Z",
                            "lastModifiedBy": "user@contoso.com",
                            "lastModifiedByType": "User",
                            "lastModifiedAt": "2026-12-21T07:49:47.026Z"
                          },
                          "properties": {
                            "tenantId": "11111111-1111-1111-1111-111111111111",
                            "hsmUri": "https://bbxmhsm-e19e0d.managedhsm.azure.net/",
                            "initialAdminObjectIds": [
                              "00000000-0000-0000-0000-000000000001"
                            ],
                            "enableSoftDelete": true,
                            "softDeleteRetentionInDays": 7,
                            "enablePurgeProtection": false,
                            "provisioningState": "Succeeded",
                            "statusMessage": "The Managed HSM is provisioned and ready to use.",
                            "networkAcls": {
                              "bypass": "AzureServices",
                              "defaultAction": "Allow",
                              "ipRules": [],
                              "virtualNetworkRules": [],
                              "serviceTags": []
                            },
                            "publicNetworkAccess": "Enabled",
                            "regions": [],
                            "securityDomainProperties": {
                              "activationStatus": "NotActivated",
                              "activationStatusMessage": "Your HSM has been provisioned, but cannot be used for cryptographic operations until it is activated. To activate the HSM, download the security domain."
                            }
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Vaults_ListByResourceGroup",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/vaults",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Vault.tsp:109",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L109",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 3,
            "percent": 75,
            "requiredTotal": 3,
            "requiredExercised": 3,
            "requiredPercent": 100,
            "optionalTotal": 1,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 2,
                "exercised": 2
              },
              "query": {
                "total": 2,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "$top",
              "in": "query",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 153,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults?api-version=2026-06-01-preview"
            },
            {
              "step": "next-page",
              "method": "GET",
              "status": 200,
              "durationMs": 154,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults?api-version=2026-06-01-preview\u0026%24skiptoken=3ZDdagIxEIXfJZReGbN%2fKi5IsSCFtt7UraDszWwybkPczTLJbrXiuzcKfYnCuRo%2bmHO%2bC2vx5N91axzLL2y13BSfm4Tl7Mv7zuVCNNBCjQ22fgw%2fPeFY2ka4vnKSdOe1bZ3AGKo4qSKuJEY8m80zXqUy5ulMRQCxmh4mShA625PEF7J95wTVHKjh1RGkqeyJGzwP0B89x3iOkRId2UErJCfWWpJ19uDHb3je3hhxJ90TdJoPAQklFkmUTHkUEvOOcND4%2ffjgTGhoDbaLXfOaQbrz%2b2I12RfPhl1HLLxf1jVhDR5VccPC6uXHmo3uStZABimcLuWflZLl5f%2f2UrIru%2f4C"
            }
          ],
          "examples": [
            {
              "name": "Vaults_ListByResourceGroup",
              "content": {
                "title": "Vaults_ListByResourceGroup",
                "operationId": "Vaults_ListByResourceGroup",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d",
                          "name": "bbxkv-e19e0d",
                          "type": "Microsoft.KeyVault/vaults",
                          "location": "eastus2",
                          "tags": {
                            "purpose": "arm-blackbox",
                            "run": "e19e0d"
                          },
                          "systemData": {
                            "createdBy": "user@contoso.com",
                            "createdByType": "User",
                            "createdAt": "2026-12-21T07:48:58.642Z",
                            "lastModifiedBy": "user@contoso.com",
                            "lastModifiedByType": "User",
                            "lastModifiedAt": "2026-12-21T07:48:58.642Z"
                          },
                          "properties": {
                            "sku": {
                              "family": "A",
                              "name": "standard"
                            },
                            "tenantId": "11111111-1111-1111-1111-111111111111",
                            "accessPolicies": [],
                            "enabledForDeployment": false,
                            "enabledForDiskEncryption": false,
                            "enabledForTemplateDeployment": false,
                            "enableSoftDelete": true,
                            "softDeleteRetentionInDays": 7,
                            "enableRbacAuthorization": true,
                            "vaultUri": "https://bbxkv-e19e0d.vault.azure.net/",
                            "provisioningState": "Succeeded",
                            "publicNetworkAccess": "Enabled"
                          }
                        }
                      ],
                      "nextLink": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults?api-version=2026-06-01-preview\u0026%24skiptoken=3ZDdagIxEIXfJZReGbN%2fKi5IsSCFtt7UraDszWwybkPczTLJbrXiuzcKfYnCuRo%2bmHO%2bC2vx5N91axzLL2y13BSfm4Tl7Mv7zuVCNNBCjQ22fgw%2fPeFY2ka4vnKSdOe1bZ3AGKo4qSKuJEY8m80zXqUy5ulMRQCxmh4mShA625PEF7J95wTVHKjh1RGkqeyJGzwP0B89x3iOkRId2UErJCfWWpJ19uDHb3je3hhxJ90TdJoPAQklFkmUTHkUEvOOcND4%2ffjgTGhoDbaLXfOaQbrz%2b2I12RfPhl1HLLxf1jVhDR5VccPC6uXHmo3uStZABimcLuWflZLl5f%2f2UrIru%2f4C"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Vaults_ListBySubscription",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/vaults",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/vaults",
          "scope": "subscription",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Vault.tsp:124",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L124",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 3,
            "exercised": 2,
            "percent": 66.7,
            "requiredTotal": 2,
            "requiredExercised": 2,
            "requiredPercent": 100,
            "optionalTotal": 1,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 1,
                "exercised": 1
              },
              "query": {
                "total": 2,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "$top",
              "in": "query",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 246,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/vaults?api-version=2026-06-01-preview"
            },
            {
              "step": "next-page",
              "method": "GET",
              "status": 200,
              "durationMs": 228,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/vaults?api-version=2026-06-01-preview\u0026%24skiptoken=3ZDRaoMwFIbfJYxdNY3arqWCDC%2fGRqcbW3XW4k1MTjWoUZJoXUvffXawlxj8nIufw3c43wVJGE0gZKWRe0FP%2fi6Kdw5yUWlMp11CGippAQ1IM6fnXsGctQ3Rfa6ZEp0RrdQEbJrbTm5hzsDCy%2fVmifMFs%2fFizS1Kbb46PnDSqXYQHJQmoWCq1e3RzF%2fh%2b4v2tSHDbepH2gk8TCsT1XMsZ4WtKTbuFAwCTvd3uppOthVIjzXMpPutCZKtTpM3lTabZZCYGvaHkiejFSTx%2bJ7Ep8PLKFJZKi7sOozqOnz%2b8NB1hqhq%2fKJQUFADPLohp5f9zxDNfn2EVFWgpuqS%2fSnJkJv9YykZuqLrDw%3d%3d"
            }
          ],
          "examples": [
            {
              "name": "Vaults_ListBySubscription",
              "content": {
                "title": "Vaults_ListBySubscription",
                "operationId": "Vaults_ListBySubscription",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d",
                          "name": "bbxkv-e19e0d",
                          "type": "Microsoft.KeyVault/vaults",
                          "location": "eastus2",
                          "tags": {
                            "purpose": "arm-blackbox",
                            "run": "e19e0d"
                          },
                          "systemData": {
                            "createdBy": "user@contoso.com",
                            "createdByType": "User",
                            "createdAt": "2026-12-21T07:48:58.642Z",
                            "lastModifiedBy": "user@contoso.com",
                            "lastModifiedByType": "User",
                            "lastModifiedAt": "2026-12-21T07:48:58.642Z"
                          },
                          "properties": {
                            "sku": {
                              "family": "A",
                              "name": "standard"
                            },
                            "tenantId": "11111111-1111-1111-1111-111111111111",
                            "accessPolicies": [],
                            "enabledForDeployment": false,
                            "enabledForDiskEncryption": false,
                            "enabledForTemplateDeployment": false,
                            "enableSoftDelete": true,
                            "softDeleteRetentionInDays": 7,
                            "enableRbacAuthorization": true,
                            "vaultUri": "https://bbxkv-e19e0d.vault.azure.net/",
                            "provisioningState": "Succeeded",
                            "publicNetworkAccess": "Enabled"
                          }
                        }
                      ],
                      "nextLink": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/vaults?api-version=2026-06-01-preview\u0026%24skiptoken=3ZDRaoMwFIbfJYxdNY3arqWCDC%2fGRqcbW3XW4k1MTjWoUZJoXUvffXawlxj8nIufw3c43wVJGE0gZKWRe0FP%2fi6Kdw5yUWlMp11CGippAQ1IM6fnXsGctQ3Rfa6ZEp0RrdQEbJrbTm5hzsDCy%2fVmifMFs%2fFizS1Kbb46PnDSqXYQHJQmoWCq1e3RzF%2fh%2b4v2tSHDbepH2gk8TCsT1XMsZ4WtKTbuFAwCTvd3uppOthVIjzXMpPutCZKtTpM3lTabZZCYGvaHkiejFSTx%2bJ7Ep8PLKFJZKi7sOozqOnz%2b8NB1hqhq%2fKJQUFADPLohp5f9zxDNfn2EVFWgpuqS%2fSnJkJv9YykZuqLrDw%3d%3d"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsms_Update",
          "method": "PATCH",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}",
          "phase": "update",
          "resourceType": "Microsoft.KeyVault/managedHSMs",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 2,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0,
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "ManagedHsm.tsp:80",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L80",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 28,
            "exercised": 7,
            "percent": 25,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 24,
            "optionalExercised": 3,
            "optionalPercent": 12.5,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 24,
                "exercised": 3
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            },
            {
              "name": "properties.tenantId",
              "in": "body",
              "required": false,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "11111111-1111-1111-1111-111111111111"
            },
            {
              "name": "properties.initialAdminObjectIds",
              "in": "body",
              "required": false,
              "type": "string[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enableSoftDelete",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.softDeleteRetentionInDays",
              "in": "body",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enablePurgeProtection",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.createMode",
              "in": "body",
              "required": false,
              "type": "CreateMode",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.bypass",
              "in": "body",
              "required": false,
              "type": "NetworkRuleBypassOptions",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.defaultAction",
              "in": "body",
              "required": false,
              "type": "NetworkRuleAction",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules",
              "in": "body",
              "required": false,
              "type": "MhsmipRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules[].value",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.serviceTags",
              "in": "body",
              "required": false,
              "type": "MhsmServiceTagRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.serviceTags[].tag",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules",
              "in": "body",
              "required": false,
              "type": "MhsmVirtualNetworkRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules[].id",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.regions",
              "in": "body",
              "required": false,
              "type": "MhsmGeoReplicatedRegion[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.regions[].name",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.regions[].isPrimary",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.publicNetworkAccess",
              "in": "body",
              "required": false,
              "type": "PublicNetworkAccess",
              "secret": false,
              "exercised": true,
              "sampleValue": "Enabled"
            },
            {
              "name": "sku.family",
              "in": "body",
              "required": false,
              "type": "ManagedHsmSkuFamily",
              "secret": false,
              "exercised": false
            },
            {
              "name": "sku.name",
              "in": "body",
              "required": false,
              "type": "ManagedHsmSkuNameV2",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.type",
              "in": "body",
              "required": false,
              "type": "ManagedServiceIdentityType",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.userAssignedIdentities",
              "in": "body",
              "required": false,
              "type": "Record\u003cunion\u003e",
              "secret": false,
              "exercised": false
            },
            {
              "name": "location",
              "in": "body",
              "required": false,
              "type": "azureLocation",
              "secret": false,
              "exercised": false
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"purpose\":\"arm-blackbox\",\"phase\":\"updated\"}"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PATCH",
              "status": 200,
              "durationMs": 619,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_Update_tags-update-retry",
              "content": {
                "title": "ManagedHsms_Update (tags-update-retry)",
                "operationId": "ManagedHsms_Update",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d",
                  "parameters": {
                    "tags": {
                      "purpose": "arm-blackbox",
                      "phase": "updated"
                    },
                    "properties": {
                      "tenantId": "11111111-1111-1111-1111-111111111111",
                      "publicNetworkAccess": "Enabled"
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "sku": {
                        "family": "B",
                        "name": "Standard_B1"
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d",
                      "name": "bbxmhsm-e19e0d",
                      "type": "Microsoft.KeyVault/managedHSMs",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox",
                        "phase": "updated"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-12-21T07:49:47.026Z",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-12-21T07:58:33.972Z"
                      },
                      "properties": {
                        "tenantId": "11111111-1111-1111-1111-111111111111",
                        "hsmUri": "https://bbxmhsm-e19e0d.managedhsm.azure.net/",
                        "initialAdminObjectIds": [
                          "00000000-0000-0000-0000-000000000001"
                        ],
                        "enableSoftDelete": true,
                        "softDeleteRetentionInDays": 7,
                        "enablePurgeProtection": false,
                        "provisioningState": "Succeeded",
                        "statusMessage": "The Managed HSM is provisioned and ready to use.",
                        "networkAcls": {
                          "bypass": "AzureServices",
                          "defaultAction": "Allow",
                          "ipRules": [],
                          "virtualNetworkRules": [],
                          "serviceTags": []
                        },
                        "publicNetworkAccess": "Enabled",
                        "regions": [],
                        "securityDomainProperties": {
                          "activationStatus": "NotActivated",
                          "activationStatusMessage": "Your HSM has been provisioned, but cannot be used for cryptographic operations until it is activated. To activate the HSM, download the security domain."
                        }
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "202"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [202] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "Vaults_Update",
          "method": "PATCH",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}",
          "phase": "update",
          "resourceType": "Microsoft.KeyVault/vaults",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0,
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "Vault.tsp:94",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L94",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 34,
            "exercised": 6,
            "percent": 17.6,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 30,
            "optionalExercised": 2,
            "optionalPercent": 6.7,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 30,
                "exercised": 2
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"purpose\":\"arm-blackbox\",\"phase\":\"updated\"}"
            },
            {
              "name": "properties.tenantId",
              "in": "body",
              "required": false,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.sku.family",
              "in": "body",
              "required": false,
              "type": "SkuFamily",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.sku.name",
              "in": "body",
              "required": false,
              "type": "SkuName",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies",
              "in": "body",
              "required": false,
              "type": "AccessPolicyEntry[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].tenantId",
              "in": "body",
              "required": false,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].objectId",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].applicationId",
              "in": "body",
              "required": false,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.keys",
              "in": "body",
              "required": false,
              "type": "KeyPermissions[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.secrets",
              "in": "body",
              "required": false,
              "type": "SecretPermissions[]",
              "secret": true,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.certificates",
              "in": "body",
              "required": false,
              "type": "CertificatePermissions[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.storage",
              "in": "body",
              "required": false,
              "type": "StoragePermissions[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enabledForDeployment",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enabledForDiskEncryption",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enabledForTemplateDeployment",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enableSoftDelete",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enableRbacAuthorization",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.softDeleteRetentionInDays",
              "in": "body",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.createMode",
              "in": "body",
              "required": false,
              "type": "CreateMode",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.enablePurgeProtection",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.bypass",
              "in": "body",
              "required": false,
              "type": "NetworkRuleBypassOptions",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.defaultAction",
              "in": "body",
              "required": false,
              "type": "NetworkRuleAction",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules",
              "in": "body",
              "required": false,
              "type": "IPRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.ipRules[].value",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules",
              "in": "body",
              "required": false,
              "type": "VirtualNetworkRule[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules[].id",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.networkAcls.virtualNetworkRules[].ignoreMissingVnetServiceEndpoint",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.publicNetworkAccess",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "enabled"
            },
            {
              "name": "properties.tokenBindingParameters.mode",
              "in": "body",
              "required": false,
              "type": "TokenBindingMode",
              "secret": true,
              "exercised": false
            },
            {
              "name": "properties.tokenBindingParameters.minimumTokenBindingStrength",
              "in": "body",
              "required": false,
              "type": "TokenBindingStrength",
              "secret": true,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PATCH",
              "status": 200,
              "durationMs": 675,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Vaults_Update_tags-update",
              "content": {
                "title": "Vaults_Update (tags-update)",
                "operationId": "Vaults_Update",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "parameters": {
                    "tags": {
                      "purpose": "arm-blackbox",
                      "phase": "updated"
                    },
                    "properties": {
                      "publicNetworkAccess": "enabled"
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d",
                      "name": "bbxkv-e19e0d",
                      "type": "Microsoft.KeyVault/vaults",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox",
                        "phase": "updated"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-12-21T07:48:58.642Z",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-12-21T07:58:15.713Z"
                      },
                      "properties": {
                        "sku": {
                          "family": "A",
                          "name": "standard"
                        },
                        "tenantId": "11111111-1111-1111-1111-111111111111",
                        "accessPolicies": [],
                        "enabledForDeployment": false,
                        "enabledForDiskEncryption": false,
                        "enabledForTemplateDeployment": false,
                        "enableSoftDelete": true,
                        "softDeleteRetentionInDays": 7,
                        "enableRbacAuthorization": true,
                        "vaultUri": "https://bbxkv-e19e0d.vault.azure.net/",
                        "provisioningState": "Succeeded",
                        "publicNetworkAccess": "Enabled"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "201"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [201] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "Keys_CreateIfNotExist",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys/{keyName}",
          "phase": "create",
          "resourceType": "Microsoft.KeyVault/vaults/keys",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Key.tsp:79",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L79",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 21,
            "exercised": 10,
            "percent": 47.6,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 16,
            "optionalExercised": 5,
            "optionalPercent": 31.3,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 16,
                "exercised": 5
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "keyName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-key-01"
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"purpose\":\"arm-blackbox\"}"
            },
            {
              "name": "properties.attributes.enabled",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "true"
            },
            {
              "name": "properties.attributes.nbf",
              "in": "body",
              "required": false,
              "type": "int64",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exp",
              "in": "body",
              "required": false,
              "type": "int64",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exportable",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.kty",
              "in": "body",
              "required": false,
              "type": "JsonWebKeyType",
              "secret": false,
              "exercised": true,
              "sampleValue": "RSA"
            },
            {
              "name": "properties.keyOps",
              "in": "body",
              "required": false,
              "type": "JsonWebKeyOperation[]",
              "secret": false,
              "exercised": true,
              "sampleValue": "[\"encrypt\",\"decrypt\"]"
            },
            {
              "name": "properties.keySize",
              "in": "body",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": true,
              "sampleValue": "2048"
            },
            {
              "name": "properties.curveName",
              "in": "body",
              "required": false,
              "type": "JsonWebKeyCurveName",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.attributes.expiryTime",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions",
              "in": "body",
              "required": false,
              "type": "LifetimeAction[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions[].trigger.timeAfterCreate",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions[].trigger.timeBeforeExpiry",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions[].action.type",
              "in": "body",
              "required": false,
              "type": "KeyRotationPolicyActionType",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy.contentType",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy.data",
              "in": "body",
              "required": false,
              "type": "bytes",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 200,
              "durationMs": 735,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys/bbx-key-01?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Keys_CreateIfNotExist_rsa-key",
              "content": {
                "title": "Keys_CreateIfNotExist (rsa-key)",
                "operationId": "Keys_CreateIfNotExist",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "keyName": "bbx-key-01",
                  "parameters": {
                    "tags": {
                      "purpose": "arm-blackbox"
                    },
                    "properties": {
                      "kty": "RSA",
                      "keyOps": [
                        "encrypt",
                        "decrypt"
                      ],
                      "keySize": 2048,
                      "attributes": {
                        "enabled": true
                      }
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys/bbx-key-01",
                      "name": "bbx-key-01",
                      "type": "Microsoft.KeyVault/vaults/keys",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox"
                      },
                      "properties": {
                        "attributes": {
                          "enabled": true,
                          "created": 1797839941,
                          "updated": 1797839941,
                          "recoveryLevel": "CustomizedRecoverable+Purgeable",
                          "exportable": false
                        },
                        "kty": "RSA",
                        "keyOps": [
                          "encrypt",
                          "decrypt"
                        ],
                        "keySize": 2048,
                        "keyUri": "https://bbxkv-e19e0d.vault.azure.net/keys/bbx-key-01",
                        "keyUriWithVersion": "https://bbxkv-e19e0d.vault.azure.net/keys/bbx-key-01/51ca0d2f57e0440b850fa3288f1447e9"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsmKeys_CreateIfNotExist",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/keys/{keyName}",
          "phase": "create",
          "resourceType": "Microsoft.KeyVault/managedHSMs/keys",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "failed_service_error",
          "attempts": 1,
          "lastHttpStatus": 400,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "ManagedHsmKey.tsp:77",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L77",
          "discrepancyCount": 1,
          "blockerReason": "HTTP 400: {\"error\":{\"code\":\"SettingDisabled\",\"message\":\"[SettingDisabled (Forbidden)] Azure Resource Manager (ARM) authorization is not permitted by default. Authorized administrators must first enable the setting 'AllowKeyManagementOperationsThrough",
          "parameterStats": {
            "total": 21,
            "exercised": 10,
            "percent": 47.6,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 16,
            "optionalExercised": 5,
            "optionalPercent": 31.3,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 16,
                "exercised": 5
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            },
            {
              "name": "keyName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-mhsm-key-01"
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"purpose\":\"arm-blackbox\"}"
            },
            {
              "name": "properties.attributes.enabled",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "true"
            },
            {
              "name": "properties.attributes.nbf",
              "in": "body",
              "required": false,
              "type": "int64",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exp",
              "in": "body",
              "required": false,
              "type": "int64",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exportable",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.kty",
              "in": "body",
              "required": false,
              "type": "JsonWebKeyType",
              "secret": false,
              "exercised": true,
              "sampleValue": "RSA-HSM"
            },
            {
              "name": "properties.keyOps",
              "in": "body",
              "required": false,
              "type": "JsonWebKeyOperation[]",
              "secret": false,
              "exercised": true,
              "sampleValue": "[\"encrypt\",\"decrypt\"]"
            },
            {
              "name": "properties.keySize",
              "in": "body",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": true,
              "sampleValue": "2048"
            },
            {
              "name": "properties.curveName",
              "in": "body",
              "required": false,
              "type": "JsonWebKeyCurveName",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.attributes.expiryTime",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions",
              "in": "body",
              "required": false,
              "type": "ManagedHsmLifetimeAction[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions[].trigger.timeAfterCreate",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions[].trigger.timeBeforeExpiry",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions[].action.type",
              "in": "body",
              "required": false,
              "type": "KeyRotationPolicyActionType",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy.contentType",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy.data",
              "in": "body",
              "required": false,
              "type": "bytes",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 400,
              "durationMs": 1301,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/keys/bbx-mhsm-key-01?api-version=2026-06-01-preview"
            }
          ],
          "examples": []
        },
        {
          "operationId": "MHSMPrivateEndpointConnections_Put",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections/{privateEndpointConnectionName}",
          "phase": "create",
          "resourceType": "Microsoft.KeyVault/managedHSMs/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": true,
            "pollCount": 7,
            "pollingHeaderUsed": "azure-asyncoperation",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "MhsmPrivateEndpointConnection.tsp:69",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L69",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 16,
            "exercised": 8,
            "percent": 50,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 11,
            "optionalExercised": 3,
            "optionalPercent": 27.3,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 11,
                "exercised": 3
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            },
            {
              "name": "privateEndpointConnectionName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-mhsm-conn"
            },
            {
              "name": "properties.privateEndpoint",
              "in": "body",
              "required": false,
              "type": "MhsmPrivateEndpoint",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState.status",
              "in": "body",
              "required": false,
              "type": "PrivateEndpointServiceConnectionStatus",
              "secret": false,
              "exercised": true,
              "sampleValue": "Approved"
            },
            {
              "name": "properties.privateLinkServiceConnectionState.description",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "Approved by ARM blackbox test"
            },
            {
              "name": "properties.privateLinkServiceConnectionState.actionsRequired",
              "in": "body",
              "required": false,
              "type": "ActionsRequired",
              "secret": false,
              "exercised": true,
              "sampleValue": "None"
            },
            {
              "name": "sku.family",
              "in": "body",
              "required": false,
              "type": "ManagedHsmSkuFamily",
              "secret": false,
              "exercised": false
            },
            {
              "name": "sku.name",
              "in": "body",
              "required": false,
              "type": "ManagedHsmSkuNameV2",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.type",
              "in": "body",
              "required": false,
              "type": "ManagedServiceIdentityType",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.userAssignedIdentities",
              "in": "body",
              "required": false,
              "type": "Record\u003cunion\u003e",
              "secret": false,
              "exercised": false
            },
            {
              "name": "etag",
              "in": "body",
              "required": false,
              "type": "eTag",
              "secret": false,
              "exercised": false
            },
            {
              "name": "location",
              "in": "body",
              "required": false,
              "type": "azureLocation",
              "secret": false,
              "exercised": false
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 200,
              "durationMs": 1569,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 560,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMTozOS42ODAxMjUxWiIsImV0YWciOiJjMzEwYjBhZDQ1OGQ0ZDFhOTMzMGRiYzc4ZGM0MWQ4OSJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 585,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMTozOS42ODAxMjUxWiIsImV0YWciOiJjMzEwYjBhZDQ1OGQ0ZDFhOTMzMGRiYzc4ZGM0MWQ4OSJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 538,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMTozOS42ODAxMjUxWiIsImV0YWciOiJjMzEwYjBhZDQ1OGQ0ZDFhOTMzMGRiYzc4ZGM0MWQ4OSJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 572,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMTozOS42ODAxMjUxWiIsImV0YWciOiJjMzEwYjBhZDQ1OGQ0ZDFhOTMzMGRiYzc4ZGM0MWQ4OSJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 611,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMTozOS42ODAxMjUxWiIsImV0YWciOiJjMzEwYjBhZDQ1OGQ0ZDFhOTMzMGRiYzc4ZGM0MWQ4OSJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 641,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMTozOS42ODAxMjUxWiIsImV0YWciOiJjMzEwYjBhZDQ1OGQ0ZDFhOTMzMGRiYzc4ZGM0MWQ4OSJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 672,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMTozOS42ODAxMjUxWiIsImV0YWciOiJjMzEwYjBhZDQ1OGQ0ZDFhOTMzMGRiYzc4ZGM0MWQ4OSJ9"
            },
            {
              "step": "final-get",
              "method": "GET",
              "status": 200,
              "durationMs": 471,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "MHSMPrivateEndpointConnections_Put_approve",
              "content": {
                "title": "MHSMPrivateEndpointConnections_Put (approve)",
                "operationId": "MHSMPrivateEndpointConnections_Put",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d",
                  "privateEndpointConnectionName": "bbx-mhsm-conn",
                  "properties": {
                    "properties": {
                      "privateLinkServiceConnectionState": {
                        "status": "Approved",
                        "description": "Approved by ARM blackbox test",
                        "actionsRequired": "None"
                      }
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn",
                      "name": "bbx-mhsm-conn",
                      "type": "Microsoft.KeyVault/vaults/privateEndpointConnections",
                      "location": "eastus2",
                      "etag": "0fcd25091000455ab5498ff41febc0b6",
                      "properties": {
                        "provisioningState": "Succeeded",
                        "privateEndpoint": {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.Network/privateEndpoints/bbx-pe-mhsm-e19e0d"
                        },
                        "privateLinkServiceConnectionState": {
                          "status": "Approved",
                          "description": "Approved by ARM blackbox test",
                          "actionsRequired": "None"
                        }
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "PrivateEndpointConnections_Put",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/privateEndpointConnections/{privateEndpointConnectionName}",
          "phase": "create",
          "resourceType": "Microsoft.KeyVault/vaults/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": true,
            "pollCount": 7,
            "pollingHeaderUsed": "azure-asyncoperation",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "PrivateEndpointConnection.tsp:64",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L64",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 10,
            "exercised": 8,
            "percent": 80,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 5,
            "optionalExercised": 3,
            "optionalPercent": 60,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 5,
                "exercised": 3
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "privateEndpointConnectionName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-vault-conn"
            },
            {
              "name": "properties.privateEndpoint",
              "in": "body",
              "required": false,
              "type": "PrivateEndpoint",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState.status",
              "in": "body",
              "required": false,
              "type": "PrivateEndpointServiceConnectionStatus",
              "secret": false,
              "exercised": true,
              "sampleValue": "Approved"
            },
            {
              "name": "properties.privateLinkServiceConnectionState.description",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "Approved by ARM blackbox test"
            },
            {
              "name": "properties.privateLinkServiceConnectionState.actionsRequired",
              "in": "body",
              "required": false,
              "type": "ActionsRequired",
              "secret": false,
              "exercised": true,
              "sampleValue": "None"
            },
            {
              "name": "etag",
              "in": "body",
              "required": false,
              "type": "eTag",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 200,
              "durationMs": 607,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 392,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMjozMS4wNDMyNDI4WiIsImV0YWciOiIyNjlhNGQ1Zjg0ZTg0YWU4OTg2MjkyNTJkMmMzYjFhMiJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 313,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMjozMS4wNDMyNDI4WiIsImV0YWciOiIyNjlhNGQ1Zjg0ZTg0YWU4OTg2MjkyNTJkMmMzYjFhMiJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 478,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMjozMS4wNDMyNDI4WiIsImV0YWciOiIyNjlhNGQ1Zjg0ZTg0YWU4OTg2MjkyNTJkMmMzYjFhMiJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 341,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMjozMS4wNDMyNDI4WiIsImV0YWciOiIyNjlhNGQ1Zjg0ZTg0YWU4OTg2MjkyNTJkMmMzYjFhMiJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 319,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMjozMS4wNDMyNDI4WiIsImV0YWciOiIyNjlhNGQ1Zjg0ZTg0YWU4OTg2MjkyNTJkMmMzYjFhMiJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 299,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMjozMS4wNDMyNDI4WiIsImV0YWciOiIyNjlhNGQ1Zjg0ZTg0YWU4OTg2MjkyNTJkMmMzYjFhMiJ9"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 312,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvYXBwcm92ZSIsInN0IjoiMjAyNi0xMi0yMVQwODoxMjozMS4wNDMyNDI4WiIsImV0YWciOiIyNjlhNGQ1Zjg0ZTg0YWU4OTg2MjkyNTJkMmMzYjFhMiJ9"
            },
            {
              "step": "final-get",
              "method": "GET",
              "status": 200,
              "durationMs": 342,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "PrivateEndpointConnections_Put_approve",
              "content": {
                "title": "PrivateEndpointConnections_Put (approve)",
                "operationId": "PrivateEndpointConnections_Put",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "privateEndpointConnectionName": "bbx-vault-conn",
                  "properties": {
                    "properties": {
                      "privateLinkServiceConnectionState": {
                        "status": "Approved",
                        "description": "Approved by ARM blackbox test",
                        "actionsRequired": "None"
                      }
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn",
                      "name": "bbx-vault-conn",
                      "type": "Microsoft.KeyVault/vaults/privateEndpointConnections",
                      "location": "eastus2",
                      "etag": "44f8787b9a95447a85a7b6a8474ba109",
                      "properties": {
                        "provisioningState": "Succeeded",
                        "privateEndpoint": {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.Network/privateEndpoints/bbx-pe-vault-e19e0d"
                        },
                        "privateLinkServiceConnectionState": {
                          "status": "Approved",
                          "description": "Approved by ARM blackbox test",
                          "actionsRequired": "None"
                        }
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Secrets_CreateOrUpdate",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets/{secretName}",
          "phase": "create",
          "resourceType": "Microsoft.KeyVault/vaults/secrets",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 2,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Secret.tsp:54",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L54",
          "discrepancyCount": 2,
          "parameterStats": {
            "total": 11,
            "exercised": 9,
            "percent": 81.8,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 6,
            "optionalExercised": 4,
            "optionalPercent": 66.7,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 6,
                "exercised": 4
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "secretName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": true,
              "exercised": true,
              "sampleValue": "\u003credacted\u003e"
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"purpose\":\"arm-blackbox\"}"
            },
            {
              "name": "properties.value",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "arm-blackbox-synthetic-value"
            },
            {
              "name": "properties.contentType",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "text/plain"
            },
            {
              "name": "properties.attributes.enabled",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "true"
            },
            {
              "name": "properties.attributes.nbf",
              "in": "body",
              "required": false,
              "type": "utcDateTime",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exp",
              "in": "body",
              "required": false,
              "type": "utcDateTime",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 200,
              "durationMs": 471,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/secrets/\u003credacted\u003e?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Secrets_CreateOrUpdate_synthetic-value-retry",
              "content": {
                "title": "Secrets_CreateOrUpdate (synthetic-value-retry)",
                "operationId": "Secrets_CreateOrUpdate",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "secretName": "\u003credacted\u003e",
                  "parameters": {
                    "tags": {
                      "purpose": "arm-blackbox"
                    },
                    "properties": {
                      "value": "arm-blackbox-synthetic-value",
                      "contentType": "text/plain",
                      "attributes": {
                        "enabled": true
                      }
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/secrets/\u003credacted\u003e",
                      "name": "bbx-secret-01",
                      "type": "Microsoft.KeyVault/vaults/secrets",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox"
                      },
                      "properties": {
                        "contentType": "text/plain",
                        "attributes": {
                          "enabled": true,
                          "created": 1797840001,
                          "updated": 1797840001
                        },
                        "secretUri": "\u003credacted\u003e",
                        "secretUriWithVersion": "\u003credacted\u003e"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "201"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [201] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "Vaults_UpdateAccessPolicy",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/accessPolicies/{operationKind}",
          "phase": "create",
          "resourceType": "Microsoft.KeyVault/vaults/accessPolicies",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Vault.tsp:141",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L141",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 13,
            "exercised": 6,
            "percent": 46.2,
            "requiredTotal": 6,
            "requiredExercised": 6,
            "requiredPercent": 100,
            "optionalTotal": 7,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 8,
                "exercised": 1
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "operationKind",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "replace"
            },
            {
              "name": "properties.accessPolicies",
              "in": "body",
              "required": true,
              "type": "AccessPolicyEntry[]",
              "secret": false,
              "exercised": true,
              "sampleValue": "[]"
            },
            {
              "name": "properties.accessPolicies[].tenantId",
              "in": "body",
              "required": false,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].objectId",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].applicationId",
              "in": "body",
              "required": false,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.keys",
              "in": "body",
              "required": false,
              "type": "KeyPermissions[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.secrets",
              "in": "body",
              "required": false,
              "type": "SecretPermissions[]",
              "secret": true,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.certificates",
              "in": "body",
              "required": false,
              "type": "CertificatePermissions[]",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.accessPolicies[].permissions.storage",
              "in": "body",
              "required": false,
              "type": "StoragePermissions[]",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 200,
              "durationMs": 458,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/accessPolicies/replace?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Vaults_UpdateAccessPolicy_empty-replace",
              "content": {
                "title": "Vaults_UpdateAccessPolicy (empty-replace)",
                "operationId": "Vaults_UpdateAccessPolicy",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "operationKind": "replace",
                  "parameters": {
                    "properties": {
                      "accessPolicies": []
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/accessPolicies/",
                      "type": "Microsoft.KeyVault/vaults/accessPolicies",
                      "properties": {
                        "accessPolicies": []
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "201"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [201] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "Keys_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys/{keyName}",
          "phase": "read",
          "resourceType": "Microsoft.KeyVault/vaults/keys",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Key.tsp:73",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L73",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 23,
            "exercised": 5,
            "percent": 21.7,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 18,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 18,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "keyName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-key-01"
            },
            {
              "name": "properties",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.enabled",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exp",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exportable",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.nbf",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.curveName",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.keyOps",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.keySize",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.kty",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy.contentType",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy.data",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.attributes",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.attributes.expiryTime",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 551,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys/bbx-key-01?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Keys_Get",
              "content": {
                "title": "Keys_Get",
                "operationId": "Keys_Get",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "keyName": "bbx-key-01"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys/bbx-key-01",
                      "name": "bbx-key-01",
                      "type": "Microsoft.KeyVault/vaults/keys",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox"
                      },
                      "properties": {
                        "attributes": {
                          "enabled": true,
                          "created": 1797839941,
                          "updated": 1797839941,
                          "recoveryLevel": "CustomizedRecoverable+Purgeable",
                          "exportable": false
                        },
                        "rotationPolicy": {
                          "lifetimeActions": [
                            {
                              "trigger": {
                                "timeBeforeExpiry": "P30D"
                              },
                              "action": {
                                "type": "Notify"
                              }
                            }
                          ]
                        },
                        "kty": "RSA",
                        "keyOps": [
                          "encrypt",
                          "decrypt"
                        ],
                        "keySize": 2048,
                        "keyUri": "https://bbxkv-e19e0d.vault.azure.net/keys/bbx-key-01",
                        "keyUriWithVersion": "https://bbxkv-e19e0d.vault.azure.net/keys/bbx-key-01/51ca0d2f57e0440b850fa3288f1447e9"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsmKeys_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/keys/{keyName}",
          "phase": "read",
          "resourceType": "Microsoft.KeyVault/managedHSMs/keys",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "blocked",
          "attempts": 0,
          "sourceLabel": "ManagedHsmKey.tsp:71",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L71",
          "discrepancyCount": 0,
          "blockerReason": "Parent ManagedHsmKeys_CreateIfNotExist live HTTP 400 SettingDisabled: AllowKeyManagementOperationsThroughARM is disabled and requires an authorized Managed HSM administrator to enable outside ARM control-plane testing",
          "parameterStats": {
            "total": 23,
            "exercised": 0,
            "percent": 0,
            "requiredTotal": 5,
            "requiredExercised": 0,
            "requiredPercent": 0,
            "optionalTotal": 18,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 0
              },
              "query": {
                "total": 1,
                "exercised": 0
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 18,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "keyName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.enabled",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exp",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exportable",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.nbf",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.curveName",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.keyOps",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.keySize",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.kty",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy.contentType",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.release_policy.data",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.attributes",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.attributes.expiryTime",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.rotationPolicy.lifetimeActions",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [],
          "examples": []
        },
        {
          "operationId": "MHSMPrivateEndpointConnections_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections/{privateEndpointConnectionName}",
          "phase": "read",
          "resourceType": "Microsoft.KeyVault/managedHSMs/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0,
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "MhsmPrivateEndpointConnection.tsp:60",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L60",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 26,
            "exercised": 5,
            "percent": 19.2,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 21,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 21,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            },
            {
              "name": "privateEndpointConnectionName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-mhsm-conn"
            },
            {
              "name": "etag",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.type",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.userAssignedIdentities",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "location",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateEndpoint",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState.actionsRequired",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState.description",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState.status",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "sku",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "sku.family",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "sku.name",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.createdAt",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.createdBy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.createdByType",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.lastModifiedAt",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.lastModifiedBy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.lastModifiedByType",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 509,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "MHSMPrivateEndpointConnections_Get",
              "content": {
                "title": "MHSMPrivateEndpointConnections_Get",
                "operationId": "MHSMPrivateEndpointConnections_Get",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d",
                  "privateEndpointConnectionName": "bbx-mhsm-conn"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn",
                      "name": "bbx-mhsm-conn",
                      "type": "Microsoft.KeyVault/vaults/privateEndpointConnections",
                      "location": "eastus2",
                      "etag": "0fcd25091000455ab5498ff41febc0b6",
                      "properties": {
                        "provisioningState": "Succeeded",
                        "privateEndpoint": {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.Network/privateEndpoints/bbx-pe-mhsm-e19e0d"
                        },
                        "privateLinkServiceConnectionState": {
                          "status": "Approved",
                          "description": "Approved by ARM blackbox test",
                          "actionsRequired": "None"
                        }
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "PrivateEndpointConnections_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/privateEndpointConnections/{privateEndpointConnectionName}",
          "phase": "read",
          "resourceType": "Microsoft.KeyVault/vaults/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0,
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "PrivateEndpointConnection.tsp:54",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L54",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 18,
            "exercised": 5,
            "percent": 27.8,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 13,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 13,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "privateEndpointConnectionName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-vault-conn"
            },
            {
              "name": "etag",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateEndpoint",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState.actionsRequired",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState.description",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState.status",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.createdAt",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.createdBy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.createdByType",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.lastModifiedAt",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.lastModifiedBy",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "systemData.lastModifiedByType",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 375,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "PrivateEndpointConnections_Get",
              "content": {
                "title": "PrivateEndpointConnections_Get",
                "operationId": "PrivateEndpointConnections_Get",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "privateEndpointConnectionName": "bbx-vault-conn"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn",
                      "name": "bbx-vault-conn",
                      "type": "Microsoft.KeyVault/vaults/privateEndpointConnections",
                      "location": "eastus2",
                      "etag": "44f8787b9a95447a85a7b6a8474ba109",
                      "properties": {
                        "provisioningState": "Succeeded",
                        "privateEndpoint": {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.Network/privateEndpoints/bbx-pe-vault-e19e0d"
                        },
                        "privateLinkServiceConnectionState": {
                          "status": "Approved",
                          "description": "Approved by ARM blackbox test",
                          "actionsRequired": "None"
                        }
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "204"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [204] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "Secrets_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets/{secretName}",
          "phase": "read",
          "resourceType": "Microsoft.KeyVault/vaults/secrets",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Secret.tsp:48",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L48",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 13,
            "exercised": 5,
            "percent": 38.5,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 8,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 8,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "secretName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": true,
              "exercised": true,
              "sampleValue": "\u003credacted\u003e"
            },
            {
              "name": "properties",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.enabled",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exp",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.nbf",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.contentType",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.value",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "unknown",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 161,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/secrets/\u003credacted\u003e?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Secrets_Get",
              "content": {
                "title": "Secrets_Get",
                "operationId": "Secrets_Get",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "secretName": "\u003credacted\u003e"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/secrets/\u003credacted\u003e",
                      "name": "bbx-secret-01",
                      "type": "Microsoft.KeyVault/vaults/secrets",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox"
                      },
                      "properties": {
                        "contentType": "text/plain",
                        "attributes": {
                          "enabled": true,
                          "created": 1797840001,
                          "updated": 1797840001
                        },
                        "secretUri": "\u003credacted\u003e",
                        "secretUriWithVersion": "\u003credacted\u003e"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Keys_List",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/vaults/keys",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Key.tsp:89",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L89",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 336,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Keys_List",
              "content": {
                "title": "Keys_List",
                "operationId": "Keys_List",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys/bbx-key-01",
                          "name": "bbx-key-01",
                          "type": "Microsoft.KeyVault/vaults/keys",
                          "location": "eastus2",
                          "tags": {
                            "purpose": "arm-blackbox"
                          },
                          "properties": {
                            "attributes": {
                              "enabled": true,
                              "created": 1797839941,
                              "updated": 1797839941,
                              "recoveryLevel": "CustomizedRecoverable+Purgeable",
                              "exportable": false
                            },
                            "keyUri": "https://bbxkv-e19e0d.vault.azure.net/keys/bbx-key-01"
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsmKeys_List",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/keys",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/managedHSMs/keys",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "blocked",
          "attempts": 0,
          "sourceLabel": "ManagedHsmKey.tsp:87",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L87",
          "discrepancyCount": 0,
          "blockerReason": "Parent ManagedHsmKeys_CreateIfNotExist live HTTP 400 SettingDisabled: AllowKeyManagementOperationsThroughARM is disabled and requires an authorized Managed HSM administrator to enable outside ARM control-plane testing",
          "parameterStats": {
            "total": 4,
            "exercised": 0,
            "percent": 0,
            "requiredTotal": 4,
            "requiredExercised": 0,
            "requiredPercent": 0,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 0
              },
              "query": {
                "total": 1,
                "exercised": 0
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [],
          "examples": []
        },
        {
          "operationId": "MHSMPrivateEndpointConnections_ListByResource",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/managedHSMs/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 2,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "MhsmPrivateEndpointConnection.tsp:99",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L99",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 950,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "MHSMPrivateEndpointConnections_ListByResource",
              "content": {
                "title": "MHSMPrivateEndpointConnections_ListByResource",
                "operationId": "MHSMPrivateEndpointConnections_ListByResource",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn",
                          "properties": {
                            "provisioningState": "Succeeded",
                            "privateEndpoint": {
                              "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.Network/privateEndpoints/bbx-pe-mhsm-e19e0d"
                            },
                            "privateLinkServiceConnectionState": {
                              "status": "Approved",
                              "description": "ARM blackbox validation",
                              "actionsRequired": "None"
                            }
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "MHSMPrivateLinkResources_ListByMHSMResource",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateLinkResources",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/managedHSMs/privateLinkResources",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "ManagedHsm.tsp:142",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L142",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 261,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateLinkResources?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "MHSMPrivateLinkResources_ListByMHSMResource",
              "content": {
                "title": "MHSMPrivateLinkResources_ListByMHSMResource",
                "operationId": "MHSMPrivateLinkResources_ListByMHSMResource",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateLinkResources/managedhsm",
                          "name": "managedhsm",
                          "type": "Microsoft.KeyVault/managedHSMs/privateLinkResources",
                          "properties": {
                            "groupId": "managedhsm",
                            "requiredMembers": [
                              "default"
                            ],
                            "requiredZoneNames": [
                              "privatelink.managedhsm.azure.net"
                            ]
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "MHSMRegions_ListByResource",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/regions",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/managedHSMs/regions",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "ManagedHsm.tsp:155",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L155",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 366,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/regions?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "MHSMRegions_ListByResource",
              "content": {
                "title": "MHSMRegions_ListByResource",
                "operationId": "MHSMRegions_ListByResource",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "name": "eastus2",
                          "provisioningState": "Succeeded",
                          "isPrimary": true
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "PrivateEndpointConnections_ListByResource",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/privateEndpointConnections",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/vaults/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 2,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "PrivateEndpointConnection.tsp:94",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L94",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 152,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "PrivateEndpointConnections_ListByResource",
              "content": {
                "title": "PrivateEndpointConnections_ListByResource",
                "operationId": "PrivateEndpointConnections_ListByResource",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn",
                          "name": "bbx-vault-conn",
                          "type": "Microsoft.KeyVault/vaults/privateEndpointConnections",
                          "location": "eastus2",
                          "properties": {
                            "provisioningState": "Succeeded",
                            "privateEndpoint": {
                              "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.Network/privateEndpoints/bbx-pe-vault-e19e0d"
                            },
                            "privateLinkServiceConnectionState": {
                              "status": "Approved",
                              "description": "ARM blackbox validation",
                              "actionsRequired": "None"
                            }
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "PrivateLinkResources_ListByVault",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/privateLinkResources",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/vaults/privateLinkResources",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Vault.tsp:155",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L155",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 129,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateLinkResources?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "PrivateLinkResources_ListByVault",
              "content": {
                "title": "PrivateLinkResources_ListByVault",
                "operationId": "PrivateLinkResources_ListByVault",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateLinkResources/vault",
                          "name": "vault",
                          "type": "Microsoft.KeyVault/vaults/privateLinkResources",
                          "properties": {
                            "groupId": "vault",
                            "requiredMembers": [
                              "default"
                            ],
                            "requiredZoneNames": [
                              "privatelink.vaultcore.azure.net"
                            ]
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Secrets_List",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/vaults/secrets",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Secret.tsp:78",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L78",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 5,
            "exercised": 4,
            "percent": 80,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 1,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 2,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "$top",
              "in": "query",
              "required": false,
              "type": "int32",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 1249,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/secrets?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Secrets_List",
              "content": {
                "title": "Secrets_List",
                "operationId": "Secrets_List",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/secrets/bbx-secret-01",
                          "name": "bbx-secret-01",
                          "type": "Microsoft.KeyVault/vaults/secrets",
                          "location": "eastus2",
                          "tags": {
                            "purpose": "arm-blackbox"
                          },
                          "properties": {
                            "contentType": "text/plain",
                            "attributes": {
                              "enabled": true,
                              "created": 1797840001,
                              "updated": 1797840001
                            },
                            "secretUri": "\u003credacted\u003e",
                            "secretUriWithVersion": "\u003credacted\u003e"
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Secrets_Update",
          "method": "PATCH",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets/{secretName}",
          "phase": "update",
          "resourceType": "Microsoft.KeyVault/vaults/secrets",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 2,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Secret.tsp:68",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Secret.tsp#L68",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 11,
            "exercised": 9,
            "percent": 81.8,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 6,
            "optionalExercised": 4,
            "optionalPercent": 66.7,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 6,
                "exercised": 4
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "secretName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": true,
              "exercised": true,
              "sampleValue": "\u003credacted\u003e"
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"purpose\":\"arm-blackbox\",\"phase\":\"updated\"}"
            },
            {
              "name": "properties.value",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "arm-blackbox-synthetic-value-updated"
            },
            {
              "name": "properties.contentType",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "application/octet-stream"
            },
            {
              "name": "properties.attributes.enabled",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "true"
            },
            {
              "name": "properties.attributes.nbf",
              "in": "body",
              "required": false,
              "type": "utcDateTime",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.attributes.exp",
              "in": "body",
              "required": false,
              "type": "utcDateTime",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PATCH",
              "status": 200,
              "durationMs": 505,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/secrets/\u003credacted\u003e?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Secrets_Update_value-update-retry",
              "content": {
                "title": "Secrets_Update (value-update-retry)",
                "operationId": "Secrets_Update",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "secretName": "\u003credacted\u003e",
                  "parameters": {
                    "tags": {
                      "purpose": "arm-blackbox",
                      "phase": "updated"
                    },
                    "properties": {
                      "value": "arm-blackbox-synthetic-value-updated",
                      "contentType": "application/octet-stream",
                      "attributes": {
                        "enabled": true
                      }
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/secrets/\u003credacted\u003e",
                      "name": "bbx-secret-01",
                      "type": "Microsoft.KeyVault/vaults/secrets",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox",
                        "phase": "updated"
                      },
                      "properties": {
                        "contentType": "application/octet-stream",
                        "attributes": {
                          "enabled": true,
                          "created": 1797840083,
                          "updated": 1797840083
                        },
                        "secretUri": "\u003credacted\u003e",
                        "secretUriWithVersion": "\u003credacted\u003e"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "201"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [201] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "Keys_GetVersion",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys/{keyName}/versions/{keyVersion}",
          "phase": "read",
          "resourceType": "Microsoft.KeyVault/vaults/keys/versions",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Key.tsp:130",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L130",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 6,
            "exercised": 6,
            "percent": 100,
            "requiredTotal": 6,
            "requiredExercised": 6,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 5,
                "exercised": 5
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "keyName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-key-01"
            },
            {
              "name": "keyVersion",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "51ca0d2f57e0440b850fa3288f1447e9"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 515,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys/bbx-key-01/versions/51ca0d2f57e0440b850fa3288f1447e9?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Keys_GetVersion_current-version",
              "content": {
                "title": "Keys_GetVersion (current-version)",
                "operationId": "Keys_GetVersion",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "keyName": "bbx-key-01",
                  "keyVersion": "51ca0d2f57e0440b850fa3288f1447e9"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys/bbx-key-01/versions/51ca0d2f57e0440b850fa3288f1447e9",
                      "name": "51ca0d2f57e0440b850fa3288f1447e9",
                      "type": "Microsoft.KeyVault/vaults/keys/versions",
                      "location": "eastus2",
                      "tags": {
                        "purpose": "arm-blackbox"
                      },
                      "properties": {
                        "attributes": {
                          "enabled": true,
                          "created": 1797839941,
                          "updated": 1797839941,
                          "recoveryLevel": "CustomizedRecoverable+Purgeable",
                          "exportable": false
                        },
                        "kty": "RSA",
                        "keyOps": [
                          "encrypt",
                          "decrypt"
                        ],
                        "keySize": 2048,
                        "keyUri": "https://bbxkv-e19e0d.vault.azure.net/keys/bbx-key-01",
                        "keyUriWithVersion": "https://bbxkv-e19e0d.vault.azure.net/keys/bbx-key-01/51ca0d2f57e0440b850fa3288f1447e9"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsmKeys_GetVersion",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/keys/{keyName}/versions/{keyVersion}",
          "phase": "read",
          "resourceType": "Microsoft.KeyVault/managedHSMs/keys/versions",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "blocked",
          "attempts": 0,
          "sourceLabel": "ManagedHsmKey.tsp:130",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L130",
          "discrepancyCount": 0,
          "blockerReason": "Parent ManagedHsmKeys_CreateIfNotExist live HTTP 400 SettingDisabled: AllowKeyManagementOperationsThroughARM is disabled and requires an authorized Managed HSM administrator to enable outside ARM control-plane testing",
          "parameterStats": {
            "total": 6,
            "exercised": 0,
            "percent": 0,
            "requiredTotal": 6,
            "requiredExercised": 0,
            "requiredPercent": 0,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 5,
                "exercised": 0
              },
              "query": {
                "total": 1,
                "exercised": 0
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "keyName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "keyVersion",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [],
          "examples": []
        },
        {
          "operationId": "Keys_ListVersions",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys/{keyName}/versions",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/vaults/keys/versions",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Key.tsp:135",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L135",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 5,
            "exercised": 5,
            "percent": 100,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "keyName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-key-01"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 387,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys/bbx-key-01/versions?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Keys_ListVersions",
              "content": {
                "title": "Keys_ListVersions",
                "operationId": "Keys_ListVersions",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "keyName": "bbx-key-01"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/keys/bbx-key-01/versions/51ca0d2f57e0440b850fa3288f1447e9",
                          "name": "51ca0d2f57e0440b850fa3288f1447e9",
                          "type": "Microsoft.KeyVault/vaults/keys/versions",
                          "location": "eastus2",
                          "tags": {
                            "purpose": "arm-blackbox"
                          },
                          "properties": {
                            "attributes": {
                              "enabled": true,
                              "created": 1797839941,
                              "updated": 1797839941,
                              "recoveryLevel": "CustomizedRecoverable+Purgeable",
                              "exportable": false
                            },
                            "keyUri": "https://bbxkv-e19e0d.vault.azure.net/keys/bbx-key-01",
                            "keyUriWithVersion": "https://bbxkv-e19e0d.vault.azure.net/keys/bbx-key-01/51ca0d2f57e0440b850fa3288f1447e9"
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsmKeys_ListVersions",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/keys/{keyName}/versions",
          "phase": "list",
          "resourceType": "Microsoft.KeyVault/managedHSMs/keys/versions",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "blocked",
          "attempts": 0,
          "sourceLabel": "ManagedHsmKey.tsp:138",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L138",
          "discrepancyCount": 0,
          "blockerReason": "Parent ManagedHsmKeys_CreateIfNotExist live HTTP 400 SettingDisabled: AllowKeyManagementOperationsThroughARM is disabled and requires an authorized Managed HSM administrator to enable outside ARM control-plane testing",
          "parameterStats": {
            "total": 5,
            "exercised": 0,
            "percent": 0,
            "requiredTotal": 5,
            "requiredExercised": 0,
            "requiredPercent": 0,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 0
              },
              "query": {
                "total": 1,
                "exercised": 0
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": false
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "keyName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": false
            }
          ],
          "wireSteps": [],
          "examples": []
        },
        {
          "operationId": "MHSMPrivateEndpointConnections_Delete",
          "method": "DELETE",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections/{privateEndpointConnectionName}",
          "phase": "delete",
          "resourceType": "Microsoft.KeyVault/managedHSMs/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 202,
          "observedLro": {
            "detected": true,
            "pollCount": 70,
            "pollingHeaderUsed": "location",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "MhsmPrivateEndpointConnection.tsp:86",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L86",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 5,
            "exercised": 5,
            "percent": 100,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            },
            {
              "name": "privateEndpointConnectionName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-mhsm-conn"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "DELETE",
              "status": 202,
              "durationMs": 2116,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 745,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjA2LjQ0Nzk4ODdaIiwiZXRhZyI6ImU4MTFiMGY5NDEzYzRjNzY5OWUwNTdkN2ExNDdmZmNjIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 516,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjA2LjQ0Nzk4ODdaIiwiZXRhZyI6ImU4MTFiMGY5NDEzYzRjNzY5OWUwNTdkN2ExNDdmZmNjIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 578,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjA2LjQ0Nzk4ODdaIiwiZXRhZyI6ImU4MTFiMGY5NDEzYzRjNzY5OWUwNTdkN2ExNDdmZmNjIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 553,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjA2LjQ0Nzk4ODdaIiwiZXRhZyI6ImU4MTFiMGY5NDEzYzRjNzY5OWUwNTdkN2ExNDdmZmNjIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1158,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjA2LjQ0Nzk4ODdaIiwiZXRhZyI6ImU4MTFiMGY5NDEzYzRjNzY5OWUwNTdkN2ExNDdmZmNjIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 567,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjA2LjQ0Nzk4ODdaIiwiZXRhZyI6ImU4MTFiMGY5NDEzYzRjNzY5OWUwNTdkN2ExNDdmZmNjIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1032,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjA2LjQ0Nzk4ODdaIiwiZXRhZyI6ImU4MTFiMGY5NDEzYzRjNzY5OWUwNTdkN2ExNDdmZmNjIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 711,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjQ3Ljc0ODY5NTdaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 670,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjUzLjQ4MjcxNjNaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 640,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjU5LjE3MzgyMzJaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 605,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjA0LjgyNjAwNTRaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1010,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjEwLjM4Nzg0MThaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 538,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjE2LjQ0OTg4NDdaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 605,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjIxLjk5ODQ3NzZaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 613,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjI3LjYyNDkxODJaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1664,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjMzLjIzNTQ0OTVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 744,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjM5LjkwMzkxMDVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 755,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjQ1LjY2MjkwODhaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 605,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjUxLjQyNjc3NTVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 777,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE1OjU3LjAzOTMwMzNaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 670,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjAyLjgyMDM5MTdaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 750,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjA4LjQ4MDEwMTRaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 545,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjE0LjI1ODU4MTVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 541,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjE5LjgxODcyMzVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 619,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjI1LjM3NTMyNzFaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 495,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjMwLjk5OTc4ODBaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 570,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjM2LjUwNDcyMjBaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 576,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjQyLjA4Njg1NDJaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 552,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjQ3LjY2Mjc4NjRaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 695,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjUzLjIyMjcyNDZaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 781,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE2OjU4LjkxNjI2NDVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 790,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjA0LjcwNDE2MTVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 715,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjEwLjQ4OTYwMDRaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 549,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjE2LjIyMzU4NjNaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 586,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjIxLjc3OTM1NDRaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 536,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjI3LjM2NzM0MjFaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1120,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjMyLjkwNjkwOTdaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 756,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjM5LjAzNDU1MTlaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 511,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjQ0LjgwNTAwODJaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 619,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjUwLjMyNTk4MTdaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 534,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE3OjU1Ljk0MzAxMzFaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 561,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjAxLjQ5MjMwMTVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 623,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjA3LjA1OTM1ODJaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 612,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjEyLjY2MTc5MDZaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 560,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjE4LjI5NTg5NjNaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 633,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjIzLjg1ODU5NzBaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 664,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjI5LjUwMTY3MjJaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 598,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjM1LjE3NTY1NjVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 553,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjQwLjc4NDI0NDRaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 567,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjQ2LjMzNTgxNzVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 567,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjUxLjkwOTMzNThaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 712,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE4OjU3LjQ3ODgzMzlaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 609,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjAzLjE5ODcyMDVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 556,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjA4LjgwNTE1NzFaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 536,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjE0LjM5MDUyNTBaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 619,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjE5LjkyNDM4NjRaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 704,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjI1LjU1NjMxNzFaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 541,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjMxLjI1NjQ2NDRaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 523,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjM2LjgyNzAzNDdaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 766,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjQyLjM1OTE1MzNaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 643,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjQ4LjA1MzU5NDZaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 538,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjUzLjc3MzYyMTRaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 632,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE5OjU5LjMzNzEzOTNaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 561,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIwOjA0Ljk0ODcxMTNaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 539,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIwOjEwLjU0NTQzNTBaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 747,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIwOjE2LjEwMDQ1NjFaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 521,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIwOjIxLjgxNDA3MjZaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 557,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIwOjI3LjM3NTY3MjNaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 507,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIwOjMyLjkxNjgwNzVaIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 204,
              "durationMs": 597,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIwOjM4LjQ0ODA5NTlaIn0"
            }
          ],
          "examples": [
            {
              "name": "MHSMPrivateEndpointConnections_Delete",
              "content": {
                "title": "MHSMPrivateEndpointConnections_Delete",
                "operationId": "MHSMPrivateEndpointConnections_Delete",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d",
                  "privateEndpointConnectionName": "bbx-mhsm-conn"
                },
                "responses": {
                  "202": {
                    "headers": {
                      "location": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d/privateEndpointConnections/bbx-mhsm-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjE0OjA2LjQ0Nzk4ODdaIiwiZXRhZyI6ImU4MTFiMGY5NDEzYzRjNzY5OWUwNTdkN2ExNDdmZmNjIn0"
                    }
                  },
                  "204": {}
                }
              },
              "observedStatusCodes": [
                "202",
                "204"
              ],
              "missingDeclaredStatusCodes": [
                "200"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [202, 204], missing declared 2xx status code(s) [200] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "PrivateEndpointConnections_Delete",
          "method": "DELETE",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/privateEndpointConnections/{privateEndpointConnectionName}",
          "phase": "delete",
          "resourceType": "Microsoft.KeyVault/vaults/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 202,
          "observedLro": {
            "detected": true,
            "pollCount": 7,
            "pollingHeaderUsed": "location",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "PrivateEndpointConnection.tsp:81",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L81",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 5,
            "exercised": 5,
            "percent": 100,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 4,
                "exercised": 4
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            },
            {
              "name": "privateEndpointConnectionName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-vault-conn"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "DELETE",
              "status": 202,
              "durationMs": 2456,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 399,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIxOjExLjA3MzE5MTVaIiwiZXRhZyI6ImNlMmRhNWI4MDQ0MDQ1ZjE5ZGZmNmM4OWJkZTc2NmNhIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 306,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIxOjExLjA3MzE5MTVaIiwiZXRhZyI6ImNlMmRhNWI4MDQ0MDQ1ZjE5ZGZmNmM4OWJkZTc2NmNhIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 336,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIxOjExLjA3MzE5MTVaIiwiZXRhZyI6ImNlMmRhNWI4MDQ0MDQ1ZjE5ZGZmNmM4OWJkZTc2NmNhIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 312,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIxOjExLjA3MzE5MTVaIiwiZXRhZyI6ImNlMmRhNWI4MDQ0MDQ1ZjE5ZGZmNmM4OWJkZTc2NmNhIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 347,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIxOjExLjA3MzE5MTVaIiwiZXRhZyI6ImNlMmRhNWI4MDQ0MDQ1ZjE5ZGZmNmM4OWJkZTc2NmNhIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 320,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIxOjExLjA3MzE5MTVaIiwiZXRhZyI6ImNlMmRhNWI4MDQ0MDQ1ZjE5ZGZmNmM4OWJkZTc2NmNhIn0"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 204,
              "durationMs": 303,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIxOjExLjA3MzE5MTVaIiwiZXRhZyI6ImNlMmRhNWI4MDQ0MDQ1ZjE5ZGZmNmM4OWJkZTc2NmNhIn0"
            }
          ],
          "examples": [
            {
              "name": "PrivateEndpointConnections_Delete",
              "content": {
                "title": "PrivateEndpointConnections_Delete",
                "operationId": "PrivateEndpointConnections_Delete",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d",
                  "privateEndpointConnectionName": "bbx-vault-conn"
                },
                "responses": {
                  "202": {
                    "headers": {
                      "location": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d/privateEndpointConnections/bbx-vault-conn?api-version=2026-06-01-preview\u0026kv-operation=eyJjb2RlIjoicHJpdmF0ZUVuZHBvaW50Q29ubmVjdGlvbnMvZGVsZXRlIiwic3QiOiIyMDI2LTEyLTIxVDA4OjIxOjExLjA3MzE5MTVaIiwiZXRhZyI6ImNlMmRhNWI4MDQ0MDQ1ZjE5ZGZmNmM4OWJkZTc2NmNhIn0"
                    }
                  },
                  "204": {}
                }
              },
              "observedStatusCodes": [
                "202",
                "204"
              ],
              "missingDeclaredStatusCodes": [
                "200"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [202, 204], missing declared 2xx status code(s) [200] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "ManagedHsms_Delete",
          "method": "DELETE",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}",
          "phase": "delete",
          "resourceType": "Microsoft.KeyVault/managedHSMs",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 202,
          "observedLro": {
            "detected": true,
            "pollCount": 72,
            "pollingHeaderUsed": "location",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "ManagedHsm.tsp:97",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsm.tsp#L97",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "DELETE",
              "status": 202,
              "durationMs": 900,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 581,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381266563330\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 639,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381322668003\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 687,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381379149304\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 633,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381436146321\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 673,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381492574043\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 689,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381549302299\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 664,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381606309305\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 755,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381662984428\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 801,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381720660743\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 827,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381778860188\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 720,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381837074834\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 701,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381894265836\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 619,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381951270091\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 606,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382007595610\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 527,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382063680253\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 660,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382119037039\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 863,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382175807642\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 708,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382234411991\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 551,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382291709704\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 664,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382347334338\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 649,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382404002092\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 610,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382460531195\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 634,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382516839363\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 659,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382573269857\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 572,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382629803450\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 569,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382685661491\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 575,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382741434740\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 574,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382797304545\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 580,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382853165902\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 618,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382909098342\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 652,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334382965323803\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 540,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383021958615\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 632,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383076915278\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 715,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383133719089\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 641,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383191049003\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 676,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383247603036\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 751,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383304464811\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 521,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383362230803\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 647,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383417383423\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 853,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383474061093\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 560,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383532669345\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 618,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383588319519\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 523,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383644537781\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 638,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383699979920\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 648,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383756452279\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 658,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383812963974\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 594,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383869634072\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 681,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383925592694\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 627,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334383982679587\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 620,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384039074810\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 615,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384095332053\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 634,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384151139750\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 744,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384207796619\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1024,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384265324554\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 785,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384325640886\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 781,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384383556635\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 634,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384441478756\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 665,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384497954468\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 656,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384554680358\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 615,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384611387936\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 572,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384667563672\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 650,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384723347267\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 609,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384780007442\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 671,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384836190304\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 717,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384892921732\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 590,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334384950008931\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 582,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334385006116546\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 672,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334385061879043\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 801,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334385118722647\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 658,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334385176838262\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 693,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334385233471364\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 611,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334385290577126\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_Delete",
              "content": {
                "title": "ManagedHsms_Delete",
                "operationId": "ManagedHsms_Delete",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "name": "bbxmhsm-e19e0d"
                },
                "responses": {
                  "200": {},
                  "202": {
                    "headers": {
                      "location": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/882363d9-2d13-436a-b3db-faed85a33822?api-version=2026-06-01-preview\u0026t=639334381266563330\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200",
                "202"
              ],
              "missingDeclaredStatusCodes": [
                "204"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200, 202], missing declared 2xx status code(s) [204] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "Vaults_Delete",
          "method": "DELETE",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}",
          "phase": "delete",
          "resourceType": "Microsoft.KeyVault/vaults",
          "scope": "resourceGroup",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "Vault.tsp:104",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L104",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "resourceGroupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "contosoResourceGroup"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "DELETE",
              "status": 200,
              "durationMs": 2827,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Vaults_Delete",
              "content": {
                "title": "Vaults_Delete",
                "operationId": "Vaults_Delete",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "vaultName": "bbxkv-e19e0d"
                },
                "responses": {
                  "200": {}
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "204"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [204] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "ManagedHsms_GetDeleted",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/locations/{location}/deletedManagedHSMs/{name}",
          "phase": "deleted-resource",
          "resourceType": "Microsoft.KeyVault/deletedManagedHSMs",
          "scope": "subscription",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "DeletedManagedHsm.tsp:31",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/DeletedManagedHsm.tsp#L31",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "location",
              "in": "path",
              "required": true,
              "type": "azureLocation",
              "secret": false,
              "exercised": true,
              "sampleValue": "eastus2"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 896,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/deletedManagedHSMs/bbxmhsm-e19e0d?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_GetDeleted",
              "content": {
                "title": "ManagedHsms_GetDeleted",
                "operationId": "ManagedHsms_GetDeleted",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "location": "eastus2",
                  "name": "bbxmhsm-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/deletedManagedHSMs/bbxmhsm-e19e0d",
                      "name": "bbxmhsm-e19e0d",
                      "type": "Microsoft.Keyvault/deletedManagedHSMs",
                      "properties": {
                        "mhsmId": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d",
                        "location": "eastus2",
                        "deletionDate": "2026-12-21T08:22:06Z",
                        "scheduledPurgeDate": "2026-12-28T08:22:06Z",
                        "purgeProtectionEnabled": false,
                        "tags": {
                          "purpose": "arm-blackbox",
                          "phase": "updated"
                        }
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsms_ListDeleted",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/deletedManagedHSMs",
          "phase": "deleted-resource",
          "resourceType": "Microsoft.KeyVault/deletedManagedHSMs",
          "scope": "subscription",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "routes.tsp:90",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/routes.tsp#L90",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 2,
            "exercised": 2,
            "percent": 100,
            "requiredTotal": 2,
            "requiredExercised": 2,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 1,
                "exercised": 1
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 2564,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/deletedManagedHSMs?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_ListDeleted",
              "content": {
                "title": "ManagedHsms_ListDeleted",
                "operationId": "ManagedHsms_ListDeleted",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/deletedManagedHSMs/bbxmhsm-e19e0d",
                          "name": "bbxmhsm-e19e0d",
                          "type": "Microsoft.Keyvault/deletedManagedHSMs",
                          "properties": {
                            "mhsmId": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/managedHSMs/bbxmhsm-e19e0d",
                            "location": "eastus2",
                            "deletionDate": "2026-12-21T08:22:06Z",
                            "scheduledPurgeDate": "2026-12-28T08:22:06Z",
                            "purgeProtectionEnabled": false,
                            "tags": {
                              "purpose": "arm-blackbox",
                              "phase": "updated"
                            }
                          }
                        }
                      ]
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ManagedHsms_PurgeDeleted",
          "method": "POST",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/locations/{location}/deletedManagedHSMs/{name}/purge",
          "phase": "deleted-resource",
          "resourceType": "Microsoft.KeyVault/deletedManagedHSMs",
          "scope": "subscription",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 202,
          "observedLro": {
            "detected": true,
            "pollCount": 119,
            "pollingHeaderUsed": "location",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "DeletedManagedHsm.tsp:37",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/DeletedManagedHsm.tsp#L37",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "location",
              "in": "path",
              "required": true,
              "type": "azureLocation",
              "secret": false,
              "exercised": true,
              "sampleValue": "eastus2"
            },
            {
              "name": "name",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxmhsm-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "POST",
              "status": 202,
              "durationMs": 1431,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/deletedManagedHSMs/bbxmhsm-e19e0d/purge?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 694,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334385885050015\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 605,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334385941865967\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 563,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334385998372668\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 641,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386053952104\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 702,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386110718342\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 617,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386167832553\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 797,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386223611082\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 751,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386282186557\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 588,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386339597389\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 902,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386395751028\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 665,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386454792780\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 639,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386511465379\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 933,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386568008812\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 624,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386627419117\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 653,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386683759625\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 613,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386740275067\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 638,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386796507172\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 588,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386852974767\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 782,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386908979662\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 582,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334386966689377\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 812,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387022669865\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 687,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387080880188\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 617,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387137890457\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 653,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387194023527\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 612,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387250797676\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 759,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387307035156\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 555,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387364674489\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 645,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387420278755\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 586,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387476715086\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 622,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387532740908\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 583,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387589066672\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 654,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387644892828\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 971,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387701332693\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1039,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387761413026\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 586,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387821864686\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 677,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387877752727\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 664,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387934637777\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 647,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334387991287361\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 631,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388048048707\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 595,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388104416423\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 677,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388160329812\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 542,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388217121198\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 833,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388272606914\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 777,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388331052374\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 657,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388388922898\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 637,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388445528198\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 615,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388502005662\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 781,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388558226601\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 668,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388616025791\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 729,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388672792756\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 758,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388730139994\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 610,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388787916127\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 804,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388843877073\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 627,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388902135084\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 967,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334388958462283\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 660,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389018214501\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 775,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389074925557\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 774,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389132791196\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 639,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389190626607\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 669,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389247132508\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 515,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389303923173\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 639,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389359340143\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 703,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389415634315\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 776,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389472700723\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 761,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389530626342\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 776,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389588087120\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 711,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389645849746\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 769,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389703370235\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 594,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389761125706\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 591,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389817149438\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 643,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389873074975\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 606,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389929480843\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 652,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334389985718981\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 603,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390042310856\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 647,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390098459541\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 653,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390154874503\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 843,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390211556062\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 895,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390270032790\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 693,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390329090246\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 689,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390386190272\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 599,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390443008549\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 670,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390499137898\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 614,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390556016414\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 624,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390612314146\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 677,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390668714889\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 695,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390725505985\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1318,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390782582639\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 636,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390845814091\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 610,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390902172157\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 641,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334390958357484\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 623,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391014981098\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 652,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391071135015\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 651,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391127781752\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 826,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391184263376\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 764,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391242756458\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 685,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391300394197\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 571,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391357300226\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 639,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391413144674\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 525,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391469606297\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 666,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391524828640\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 596,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391581552355\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 597,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391637467192\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 644,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391693511814\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 625,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391749864773\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 634,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391806351427\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 654,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391862679934\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 628,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391919247578\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 604,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334391975562537\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 843,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392031565491\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 585,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392090242044\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 995,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392146192376\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 637,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392206306131\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 635,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392262699422\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 607,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392319169645\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 714,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392375342135\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 1321,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392432537981\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 718,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392495865166\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 659,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392552501957\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 487,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334392609789411\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            }
          ],
          "examples": [
            {
              "name": "ManagedHsms_PurgeDeleted",
              "content": {
                "title": "ManagedHsms_PurgeDeleted",
                "operationId": "ManagedHsms_PurgeDeleted",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "location": "eastus2",
                  "name": "bbxmhsm-e19e0d"
                },
                "responses": {
                  "202": {
                    "headers": {
                      "location": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/managedHsmOperationResults/f6938fd5-ba59-4b27-bf05-65b5ed183ed3?api-version=2026-06-01-preview\u0026t=639334385885050015\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "202"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Vaults_GetDeleted",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/locations/{location}/deletedVaults/{vaultName}",
          "phase": "deleted-resource",
          "resourceType": "Microsoft.KeyVault/deletedVaults",
          "scope": "subscription",
          "isLroDeclared": false,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "DeletedVault.tsp:33",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/DeletedVault.tsp#L33",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "location",
              "in": "path",
              "required": true,
              "type": "azureLocation",
              "secret": false,
              "exercised": true,
              "sampleValue": "eastus2"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 377,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/deletedVaults/bbxkv-e19e0d?api-version=2026-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Vaults_GetDeleted",
              "content": {
                "title": "Vaults_GetDeleted",
                "operationId": "Vaults_GetDeleted",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "location": "eastus2",
                  "vaultName": "bbxkv-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/deletedVaults/bbxkv-e19e0d",
                      "name": "bbxkv-e19e0d",
                      "type": "Microsoft.KeyVault/deletedVaults",
                      "properties": {
                        "vaultId": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d",
                        "location": "eastus2",
                        "tags": {
                          "purpose": "arm-blackbox",
                          "phase": "updated"
                        },
                        "deletionDate": "2026-12-21T08:29:10Z",
                        "scheduledPurgeDate": "2026-12-28T08:29:10Z"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Vaults_ListDeleted",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/deletedVaults",
          "phase": "deleted-resource",
          "resourceType": "Microsoft.KeyVault/deletedVaults",
          "scope": "subscription",
          "isLroDeclared": false,
          "isPageable": true,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "routes.tsp:26",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/routes.tsp#L26",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 2,
            "exercised": 2,
            "percent": 100,
            "requiredTotal": 2,
            "requiredExercised": 2,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 1,
                "exercised": 1
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 1042,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/deletedVaults?api-version=2026-06-01-preview"
            },
            {
              "step": "next-page",
              "method": "GET",
              "status": 200,
              "durationMs": 214,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/deletedVaults?api-version=2026-06-01-preview\u0026%24skiptoken=7dBba4MwFAfw7xLGnmo19rYKZdhpoV2jaBNHwZdoUiteSdLLWvrdlxX2LQbn5RwO53%2f43UHLr2pbtpUEzh347g6TnQ0ccFSql45pNrSlBW94q4b0dhJ8mHeNKU%2bZzEXZq7JrpckhzaCdWQbLuWWMZ%2fOxkY1yaIxmzKIUsulhwsxedOeScSFNVOaik91BDT%2f5d0JPtTIZr7ni7NnId9qXxllv6uML27KnhqULGr3g55JfXl9kpZO7ircLUiVfcbLBMYlX2E%2fIjszDLanJwVtDhPeXwItgiF0rxPsRukUw8Oq36Hb8CPzNMiJrGJLEC3x0RbiYIMyWCNfLwI8sVMUr5K3BYwCoaNyiELyg%2bkH8m6px3BiBwVMOUVFxoUf39A8vBU76z6f5UvAAjx8%3d"
            }
          ],
          "examples": [
            {
              "name": "Vaults_ListDeleted",
              "content": {
                "title": "Vaults_ListDeleted",
                "operationId": "Vaults_ListDeleted",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/deletedVaults/bbxkv-e19e0d",
                          "name": "bbxkv-e19e0d",
                          "type": "Microsoft.KeyVault/deletedVaults",
                          "properties": {
                            "vaultId": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.KeyVault/vaults/bbxkv-e19e0d",
                            "location": "eastus2",
                            "tags": {
                              "purpose": "arm-blackbox",
                              "phase": "updated"
                            },
                            "deletionDate": "2026-12-21T08:29:10Z",
                            "scheduledPurgeDate": "2026-12-28T08:29:10Z"
                          }
                        }
                      ],
                      "nextLink": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/deletedVaults?api-version=2026-06-01-preview\u0026%24skiptoken=7dBba4MwFAfw7xLGnmo19rYKZdhpoV2jaBNHwZdoUiteSdLLWvrdlxX2LQbn5RwO53%2f43UHLr2pbtpUEzh347g6TnQ0ccFSql45pNrSlBW94q4b0dhJ8mHeNKU%2bZzEXZq7JrpckhzaCdWQbLuWWMZ%2fOxkY1yaIxmzKIUsulhwsxedOeScSFNVOaik91BDT%2f5d0JPtTIZr7ni7NnId9qXxllv6uML27KnhqULGr3g55JfXl9kpZO7ircLUiVfcbLBMYlX2E%2fIjszDLanJwVtDhPeXwItgiF0rxPsRukUw8Oq36Hb8CPzNMiJrGJLEC3x0RbiYIMyWCNfLwI8sVMUr5K3BYwCoaNyiELyg%2bkH8m6px3BiBwVMOUVFxoUf39A8vBU76z6f5UvAAjx8%3d"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Vaults_PurgeDeleted",
          "method": "POST",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/locations/{location}/deletedVaults/{vaultName}/purge",
          "phase": "deleted-resource",
          "resourceType": "Microsoft.KeyVault/deletedVaults",
          "scope": "subscription",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 202,
          "observedLro": {
            "detected": true,
            "pollCount": 2,
            "pollingHeaderUsed": "location",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "DeletedVault.tsp:39",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/DeletedVault.tsp#L39",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 4,
            "exercised": 4,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 0,
            "optionalExercised": 0,
            "optionalPercent": 100,
            "byLocation": {
              "path": {
                "total": 3,
                "exercised": 3
              },
              "query": {
                "total": 1,
                "exercised": 1
              },
              "header": {
                "total": 0,
                "exercised": 0
              },
              "body": {
                "total": 0,
                "exercised": 0
              }
            }
          },
          "parameters": [
            {
              "name": "api-version",
              "in": "query",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2026-06-01-preview"
            },
            {
              "name": "subscriptionId",
              "in": "path",
              "required": true,
              "type": "uuid",
              "secret": false,
              "exercised": true,
              "sampleValue": "00000000-0000-0000-0000-000000000000"
            },
            {
              "name": "location",
              "in": "path",
              "required": true,
              "type": "azureLocation",
              "secret": false,
              "exercised": true,
              "sampleValue": "eastus2"
            },
            {
              "name": "vaultName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxkv-e19e0d"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "POST",
              "status": 202,
              "durationMs": 580,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/deletedVaults/bbxkv-e19e0d/purge?api-version=2026-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 202,
              "durationMs": 423,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/operationResults/VVR8MDYzOTMzNDM5Mjk3MzEyNzg3Nnw0MTE0NjAwNTc5MTU0MzUzOTVGMTZERDdGMzUzMUMwRQ?api-version=2026-06-01-preview\u0026t=639334392964372742\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 408,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/operationResults/VVR8MDYzOTMzNDM5Mjk3MzEyNzg3Nnw0MTE0NjAwNTc5MTU0MzUzOTVGMTZERDdGMzUzMUMwRQ?api-version=2026-06-01-preview\u0026t=639334393018734276\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            }
          ],
          "examples": [
            {
              "name": "Vaults_PurgeDeleted",
              "content": {
                "title": "Vaults_PurgeDeleted",
                "operationId": "Vaults_PurgeDeleted",
                "parameters": {
                  "api-version": "2026-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "location": "eastus2",
                  "vaultName": "bbxkv-e19e0d"
                },
                "responses": {
                  "200": {
                    "body": {
                      "createdDateTime": "2026-12-21 08:41:36Z",
                      "lastActionDateTime": "2026-12-21 08:41:43Z",
                      "status": "Succeeded"
                    }
                  },
                  "202": {
                    "headers": {
                      "location": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.KeyVault/locations/eastus2/operationResults/VVR8MDYzOTMzNDM5Mjk3MzEyNzg3Nnw0MTE0NjAwNTc5MTU0MzUzOTVGMTZERDdGMzUzMUMwRQ?api-version=2026-06-01-preview\u0026t=639334392964372742\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e",
                      "retry-after": "5"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200",
                "202"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        }
      ]
    }
  ]
};
