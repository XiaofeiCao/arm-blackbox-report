window.__ARM_BLACKBOX_PORTAL_DATA__ = {
  "schemaVersion": "1.0",
  "generatedAt": "2026-12-01T08:26:46.040Z",
  "portfolioSummary": {
    "totalServices": 1,
    "totalOperations": 29,
    "testedOperations": 29,
    "apiCoveragePercent": 100,
    "parameterCoverage": {
      "total": 172,
      "exercised": 142,
      "percent": 82.6,
      "requiredTotal": 123,
      "requiredExercised": 123,
      "requiredPercent": 100,
      "optionalTotal": 49,
      "optionalExercised": 19,
      "optionalPercent": 38.8,
      "byLocation": {
        "path": {
          "total": 88,
          "exercised": 88
        },
        "query": {
          "total": 34,
          "exercised": 29
        },
        "header": {
          "total": 0,
          "exercised": 0
        },
        "body": {
          "total": 50,
          "exercised": 25
        }
      }
    },
    "totalDiscrepancies": 4,
    "blockingDiscrepancies": 0,
    "warningDiscrepancies": 4,
    "totalGeneratedExamples": 29,
    "oavCompleteExamples": 23
  },
  "services": [
    {
      "serviceId": "microsoft.appconfiguration::2025-06-01-preview::9a821f09",
      "serviceName": "appconfiguration",
      "providerNamespace": "Microsoft.AppConfiguration",
      "apiVersion": "2025-06-01-preview",
      "availableApiVersions": [
        "2025-02-01-preview",
        "2025-06-01-preview",
        "2025-08-01-preview"
      ],
      "armBaseUrl": "https://management.azure.com",
      "specRelativeDir": "specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration",
      "githubSpecUrl": "https://github.com/Azure/azure-rest-api-specs/tree/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration",
      "testedAt": "2026-12-01T08:26:45.938Z",
      "region": "eastus2",
      "rgCleanupStatus": "deleted",
      "apiCoverage": {
        "totalOperations": 29,
        "testedOperations": 29,
        "coveragePercent": 100,
        "passedClean": 25,
        "passedWithMismatch": 4,
        "failedServiceError": 0,
        "blocked": 0,
        "pending": 0
      },
      "parameterCoverage": {
        "total": 172,
        "exercised": 142,
        "percent": 82.6,
        "requiredTotal": 123,
        "requiredExercised": 123,
        "requiredPercent": 100,
        "optionalTotal": 49,
        "optionalExercised": 19,
        "optionalPercent": 38.8,
        "byLocation": {
          "path": {
            "total": 88,
            "exercised": 88
          },
          "query": {
            "total": 34,
            "exercised": 29
          },
          "header": {
            "total": 0,
            "exercised": 0
          },
          "body": {
            "total": 50,
            "exercised": 25
          }
        }
      },
      "discrepancySummary": {
        "total": 4,
        "blocking": 0,
        "warning": 4,
        "info": 0,
        "byRule": {
          "LRO-HEADER-DRIFT": 2,
          "SCHEMA-RESPONSE-DRIFT": 2
        },
        "byCategory": {
          "Breaking Change in Live API": 0,
          "Undocumented API Behaviors": 0,
          "Inconsistency Between API Behavior and API Spec": 4,
          "Published API or API Spec Is Not Public Facing": 0,
          "Gaps in API Design": 0
        }
      },
      "generatedExamplesCount": 29,
      "oavCompleteExamplesCount": 23,
      "discrepancies": [
        {
          "serviceId": "microsoft.appconfiguration::2025-06-01-preview::9a821f09",
          "providerNamespace": "Microsoft.AppConfiguration",
          "apiVersion": "2025-06-01-preview",
          "ruleId": "LRO-HEADER-DRIFT",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "warning",
          "operationId": "ConfigurationStores_Create",
          "sourceLabel": "ConfigurationStore.tsp:53",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L53",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "ConfigurationStores_Create",
              "sourceLabel": "ConfigurationStore.tsp:53",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L53",
              "snippet": {
                "startLine": 53,
                "highlightLine": 53,
                "lines": [
                  "  create is ArmResourceCreateOrReplaceAsync\u003c",
                  "    ConfigurationStore,",
                  "    LroHeaders = ArmLroLocationHeader\u003cFinalResult = ConfigurationStore\u003e \u0026",
                  "      Azure.Core.Foundations.RetryAfterHeader",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Declared LRO polling headers for HTTP 201 on ConfigurationStores_Create do not match live wire headers.",
          "specExpectation": "Declared response headers on 201: [location, retry-after].",
          "actualWireBehavior": "Live response provided: azure-asyncoperation=true, location=false, operation-location=false.",
          "evidence": {
            "statusCode": 201,
            "declaredHeaders": [
              "location",
              "retry-after"
            ],
            "actualAsyncOperation": true,
            "actualLocation": false,
            "actualOperationLocation": false
          }
        },
        {
          "serviceId": "microsoft.appconfiguration::2025-06-01-preview::9a821f09",
          "providerNamespace": "Microsoft.AppConfiguration",
          "apiVersion": "2025-06-01-preview",
          "ruleId": "SCHEMA-RESPONSE-DRIFT",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "warning",
          "operationId": "Snapshots_Create",
          "sourceLabel": "Snapshot.tsp:45",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L45",
          "sourceRefs": [
            {
              "role": "definition",
              "symbol": "CompositionType.Key",
              "sourceLabel": "models.tsp:191",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/models.tsp#L191",
              "snippet": {
                "startLine": 188,
                "highlightLine": 191,
                "lines": [
                  "union CompositionType {",
                  "  string,",
                  "  #suppress \"@azure-tools/typespec-azure-core/documentation-required\" \"For backward compatibility\"",
                  "  Key: \"Key\",",
                  "  #suppress \"@azure-tools/typespec-azure-core/documentation-required\" \"For backward compatibility\"",
                  "  Key_Label: \"Key_Label\","
                ]
              }
            },
            {
              "role": "property",
              "symbol": "SnapshotProperties.compositionType",
              "sourceLabel": "models.tsp:1018",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/models.tsp#L1018",
              "snippet": {
                "startLine": 1016,
                "highlightLine": 1018,
                "lines": [
                  "   * The composition type describes how the key-values within the snapshot are composed. The 'key' composition type ensures there are no two key-values containing the same key. The 'key_label' composition type ensures there are no two key-values containing the same key and label.",
                  "   */",
                  "  compositionType?: CompositionType;",
                  "",
                  "  /**"
                ]
              }
            },
            {
              "role": "operation",
              "symbol": "Snapshots_Create",
              "sourceLabel": "Snapshot.tsp:45",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L45",
              "snippet": {
                "startLine": 45,
                "highlightLine": 45,
                "lines": [
                  "  create is ArmResourceCreateOrReplaceAsync\u003cSnapshot\u003e;"
                ]
              }
            }
          ],
          "summary": "TypeSpec wire validator found 1 response schema discrepancy(ies) on Snapshots_Create.",
          "specExpectation": "Live response body and headers must conform to the TypeSpec response model for HTTP 201.",
          "actualWireBehavior": "[UNION_CASE_MISMATCH] Value \"key\" differs in casing from declared TypeSpec union variant \"Key\" at $.response.body.properties.compositionType.",
          "evidence": {
            "statusCode": 201,
            "issues": [
              {
                "code": "UNION_CASE_MISMATCH",
                "message": "Value \"key\" differs in casing from declared TypeSpec union variant \"Key\" at $.response.body.properties.compositionType.",
                "path": "$.response.body.properties.compositionType",
                "severity": "warning",
                "sourceLocation": {
                  "file": "specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/models.tsp",
                  "line": 191,
                  "column": 3
                },
                "symbolName": "CompositionType.Key",
                "propertyLocation": {
                  "file": "specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/models.tsp",
                  "line": 1018,
                  "column": 3
                },
                "propertySymbol": "SnapshotProperties.compositionType"
              }
            ]
          }
        },
        {
          "serviceId": "microsoft.appconfiguration::2025-06-01-preview::9a821f09",
          "providerNamespace": "Microsoft.AppConfiguration",
          "apiVersion": "2025-06-01-preview",
          "ruleId": "LRO-HEADER-DRIFT",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "warning",
          "operationId": "PrivateEndpointConnections_CreateOrUpdate",
          "sourceLabel": "PrivateEndpointConnection.tsp:38",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateEndpointConnection.tsp#L38",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "PrivateEndpointConnections_CreateOrUpdate",
              "sourceLabel": "PrivateEndpointConnection.tsp:38",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateEndpointConnection.tsp#L38",
              "snippet": {
                "startLine": 38,
                "highlightLine": 38,
                "lines": [
                  "  createOrUpdate is ArmResourceCreateOrReplaceAsync\u003c",
                  "    PrivateEndpointConnection,",
                  "    LroHeaders = ArmLroLocationHeader\u003cFinalResult = PrivateEndpointConnection\u003e \u0026",
                  "      Azure.Core.Foundations.RetryAfterHeader",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Declared LRO polling headers for HTTP 201 on PrivateEndpointConnections_CreateOrUpdate do not match live wire headers.",
          "specExpectation": "Declared response headers on 201: [location, retry-after].",
          "actualWireBehavior": "Live response provided: azure-asyncoperation=true, location=false, operation-location=false.",
          "evidence": {
            "statusCode": 201,
            "declaredHeaders": [
              "location",
              "retry-after"
            ],
            "actualAsyncOperation": true,
            "actualLocation": false,
            "actualOperationLocation": false
          }
        },
        {
          "serviceId": "microsoft.appconfiguration::2025-06-01-preview::9a821f09",
          "providerNamespace": "Microsoft.AppConfiguration",
          "apiVersion": "2025-06-01-preview",
          "ruleId": "SCHEMA-RESPONSE-DRIFT",
          "category": "Inconsistency Between API Behavior and API Spec",
          "severity": "warning",
          "operationId": "PrivateEndpointConnections_Delete",
          "sourceLabel": "PrivateEndpointConnection.tsp:48",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateEndpointConnection.tsp#L48",
          "sourceRefs": [
            {
              "role": "operation",
              "symbol": "PrivateEndpointConnections_Delete",
              "sourceLabel": "PrivateEndpointConnection.tsp:48",
              "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateEndpointConnection.tsp#L48",
              "snippet": {
                "startLine": 47,
                "highlightLine": 48,
                "lines": [
                  "  #suppress \"@azure-tools/typespec-azure-resource-manager/arm-delete-operation-response-codes\" \"For backward compatibility\"",
                  "  delete is ArmResourceDeleteWithoutOkAsync\u003c",
                  "    PrivateEndpointConnection,",
                  "    Response =",
                  "      | ArmDeletedResponse",
                  "      | ArmDeleteAcceptedLroResponse",
                  "      | ArmDeletedNoContentResponse",
                  "  \u003e;"
                ]
              }
            }
          ],
          "summary": "Live HTTP 202 response on PrivateEndpointConnections_Delete returned a JSON body, but TypeSpec declares no response body for 202.",
          "specExpectation": "HTTP 202 response has no body model in TypeSpec.",
          "actualWireBehavior": "Live service returned a JSON body with keys [type, properties, id, name].",
          "evidence": {
            "statusCode": 202
          }
        }
      ],
      "operations": [
        {
          "operationId": "Operations_CheckNameAvailability",
          "method": "POST",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.AppConfiguration/checkNameAvailability",
          "phase": "preflight-discovery",
          "resourceType": "Microsoft.AppConfiguration/checkNameAvailability",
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
          "sourceLabel": "routes.tsp:43",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/routes.tsp#L43",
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
              "sampleValue": "2025-06-01-preview"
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
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "type",
              "in": "body",
              "required": true,
              "type": "ConfigurationResourceType",
              "secret": false,
              "exercised": true,
              "sampleValue": "Microsoft.AppConfiguration/configurationStores"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "POST",
              "status": 200,
              "durationMs": 639,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/checkNameAvailability?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Operations_CheckNameAvailability",
              "content": {
                "title": "Operations_CheckNameAvailability",
                "operationId": "Operations_CheckNameAvailability",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "checkNameAvailabilityParameters": {
                    "type": "Microsoft.AppConfiguration/configurationStores",
                    "name": "bbxappcfg809979"
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "nameAvailable": true,
                      "message": "The specified name is available.",
                      "reason": null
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
          "pathTemplate": "/providers/Microsoft.AppConfiguration/operations",
          "phase": "preflight-discovery",
          "resourceType": "Microsoft.AppConfiguration/operations",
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
            "total": 2,
            "exercised": 1,
            "percent": 50,
            "requiredTotal": 1,
            "requiredExercised": 1,
            "requiredPercent": 100,
            "optionalTotal": 1,
            "optionalExercised": 0,
            "optionalPercent": 0,
            "byLocation": {
              "path": {
                "total": 0,
                "exercised": 0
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
              "sampleValue": "2025-06-01-preview"
            },
            {
              "name": "$skipToken",
              "in": "query",
              "required": false,
              "type": "string",
              "secret": true,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 510,
              "sanitizedUrl": "/providers/Microsoft.AppConfiguration/operations?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Operations_List",
              "content": {
                "title": "Operations_List",
                "operationId": "Operations_List",
                "parameters": {
                  "api-version": "2025-06-01-preview"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "name": "Microsoft.AppConfiguration/operations/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Operation",
                            "operation": "List Operations",
                            "description": "Lists all of the operations supported by Microsoft App Configuration."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/register/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Microsoft App Configuration",
                            "operation": "Register for Microsoft App Configuration",
                            "description": "Registers a subscription to use Microsoft App Configuration."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/unregister/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Microsoft App Configuration",
                            "operation": "Unregister for Microsoft App Configuration",
                            "description": "Unregisters a subscription from using Microsoft App Configuration."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/locations/operationsStatus/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": null,
                            "operation": "Get Operation Status",
                            "description": "Get the status of an operation."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/checkNameAvailability/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": null,
                            "operation": "Check Name Availability",
                            "description": "Check whether the resource name is available for use."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/locations/checkNameAvailability/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": null,
                            "operation": "Check Name Availability",
                            "description": "Check whether the resource name is available for use."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store",
                            "operation": "Get Configuration Store or List Configuration Stores",
                            "description": "Gets the properties of the specified configuration store or lists all the configuration stores under the specified resource group or subscription."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store",
                            "operation": "Create or Update Configuration Store",
                            "description": "Create or update a configuration store with the specified parameters."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/delete",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store",
                            "operation": "Delete Configuration Store",
                            "description": "Deletes a configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/ListKeys/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store",
                            "operation": "List Configuration Store API Keys",
                            "description": "Lists the API keys for the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/RegenerateKey/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store",
                            "operation": "Regenerate Configuration Store API Key",
                            "description": "Regenerates of the API key's for the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/ListKeyValue/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store",
                            "operation": "List Configuration Store Key-Value",
                            "description": "Lists a key-value for the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/eventGridFilters/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store Event Grid Filter",
                            "operation": "Get Configuration Store Event Grid Filter or List Configuration Store Event Grid Filters",
                            "description": "Gets the properties of the specified configuration store event grid filter or lists all the configuration store event grid filters under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/eventGridFilters/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store Event Grid Filter",
                            "operation": "Create or Update Configuration Store Event Grid Filter",
                            "description": "Create or update a configuration store event grid filter with the specified parameters."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/eventGridFilters/delete",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store Event Grid Filter",
                            "operation": "Delete Configuration Store Event Grid Filter",
                            "description": "Deletes a configuration store event grid filter."
                          },
                          "properties": null
                        },
                        {
                          "origin": "System",
                          "name": "Microsoft.AppConfiguration/configurationStores/providers/Microsoft.Insights/metricDefinitions/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Microsoft App Configuration Metric Definition.",
                            "operation": "Read Configuration Store Metric Definitions",
                            "description": "Retrieve all metric definitions for Microsoft App Configuration."
                          },
                          "properties": {
                            "serviceSpecification": {
                              "metricSpecifications": [
                                {
                                  "name": "HttpIncomingRequestCount",
                                  "displayName": "HttpIncomingRequestCount",
                                  "displayDescription": "Total number of incoming http requests.",
                                  "unit": "Count",
                                  "aggregationType": "Count",
                                  "internalMetricName": "HttpIncomingRequestCount",
                                  "fillGapWithZero": true,
                                  "dimensions": [
                                    {
                                      "name": "StatusCode",
                                      "internalName": "StatusCode",
                                      "displayName": "HttpStatusCode"
                                    },
                                    {
                                      "name": "Authentication",
                                      "internalName": "Authentication",
                                      "displayName": "AuthenticationScheme"
                                    }
                                  ]
                                },
                                {
                                  "name": "HttpIncomingRequestDuration",
                                  "displayName": "HttpIncomingRequestDuration",
                                  "displayDescription": "Latency on an http request.",
                                  "unit": "Count",
                                  "aggregationType": "Average",
                                  "internalMetricName": "HttpIncomingRequestDuration",
                                  "fillGapWithZero": true,
                                  "dimensions": [
                                    {
                                      "name": "StatusCode",
                                      "internalName": "StatusCode",
                                      "displayName": "HttpStatusCode"
                                    },
                                    {
                                      "name": "Authentication",
                                      "internalName": "Authentication",
                                      "displayName": "AuthenticationScheme"
                                    }
                                  ]
                                },
                                {
                                  "name": "ThrottledHttpRequestCount",
                                  "displayName": "ThrottledHttpRequestCount",
                                  "displayDescription": "Throttled http requests.",
                                  "unit": "Count",
                                  "aggregationType": "Count",
                                  "internalMetricName": "ThrottledHttpRequestCount",
                                  "fillGapWithZero": true
                                }
                              ],
                              "logSpecifications": null
                            }
                          }
                        },
                        {
                          "origin": "System",
                          "name": "Microsoft.AppConfiguration/configurationStores/providers/Microsoft.Insights/diagnosticSettings/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store",
                            "operation": "Read Configuration Store Diagnostic Settings",
                            "description": "Read all Diagnostic Settings values for a Configuration Store."
                          },
                          "properties": null
                        },
                        {
                          "origin": "System",
                          "name": "Microsoft.AppConfiguration/configurationStores/providers/Microsoft.Insights/diagnosticSettings/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store",
                            "operation": "Write Configuration Store Diagnostic Settings",
                            "description": "Write/Overwrite Diagnostic Settings for Microsoft App Configuration."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/providers/Microsoft.Insights/logDefinitions/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Microsoft App Configuration Log Definition.",
                            "operation": "Read Configuration Store Log Definitions",
                            "description": "Retrieve all log definitions for Microsoft App Configuration."
                          },
                          "properties": {
                            "serviceSpecification": {
                              "metricSpecifications": null,
                              "logSpecifications": [
                                {
                                  "name": "HttpRequest",
                                  "displayName": "HTTP Requests"
                                },
                                {
                                  "name": "Audit",
                                  "displayName": "Audit"
                                }
                              ]
                            }
                          }
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnectionProxies/validate/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Validate Private Endpoint Connection Proxy",
                            "description": "Validate a private endpoint connection proxy under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnectionProxies/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Get Private Endpoint Connection Proxy",
                            "description": "Get a private endpoint connection proxy under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnectionProxies/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Create or Update Private Endpoint Connection Proxy",
                            "description": "Create or update a private endpoint connection proxy under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnectionProxies/delete",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Private Endpoint Connection Proxy",
                            "operation": "Delete Private Endpoint Connection Proxy",
                            "description": "Delete a private endpoint connection proxy under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Private Endpoint Connection",
                            "operation": "Get Private Endpoint Connection or List Private Endpoint Connections",
                            "description": "Get a private endpoint connection or list private endpoint connections under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Private Endpoint Connection",
                            "operation": "Approve or Reject Private Endpoint Connection",
                            "description": "Approve or reject a private endpoint connection under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections/delete",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Private Endpoint Connection",
                            "operation": "Delete Private Endpoint Connection",
                            "description": "Delete a private endpoint connection under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/PrivateEndpointConnectionsApproval/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Private Endpoint Connection",
                            "operation": "Auto-Approve Private Endpoint Connection",
                            "description": "Auto-Approve a private endpoint connection under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/privateLinkResources/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Private Link",
                            "operation": "List Private Link",
                            "description": "Lists all the private link resources under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/keyValues/read",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Key-Value",
                            "operation": "Read Key-Value",
                            "description": "Reads a key-value from the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/keyValues/write",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Key-Value",
                            "operation": "Write Key-Value",
                            "description": "Creates or updates a key-value in the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/keyValues/delete",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Key-Value",
                            "operation": "Delete Key-Value",
                            "description": "Deletes an existing key-value from the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/keyValues/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Key-Value",
                            "operation": "Act Upon and Read Key-Value",
                            "description": "Performs an action on an existing key-value from the configuration store. This also grants the ability to read key values."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/keyValues/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Key-Value",
                            "operation": "Write Key-Value",
                            "description": "Creates or updates a key-value in the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/keyValues/delete",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Key-Value",
                            "operation": "Delete Key-Value",
                            "description": "Deletes an existing key-value from the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/locations/deletedConfigurationStores/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Deleted Configuration Store",
                            "operation": "Get Deleted Configuration Store or List Deleted Configuration Stores",
                            "description": "Gets the properties of the specified deleted configuration store or lists all the deleted configuration stores under the specified subscription."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/locations/deletedConfigurationStores/purge/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Deleted Configuration Store",
                            "operation": "Purge Deleted Configuration Store",
                            "description": "Purge the specified deleted configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/replicas/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Replica",
                            "operation": "Get Replica or List Replicas",
                            "description": "Gets the properties of the specified replica or lists all the replicas under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/replicas/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Replica",
                            "operation": "Create Replica",
                            "description": "Creates a replica with the specified parameters."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/replicas/delete",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Replica",
                            "operation": "Delete Replica",
                            "description": "Deletes a replica."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/snapshots/read",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Snapshot",
                            "operation": "Read Snapshot",
                            "description": "Reads a snapshot from the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/snapshots/write",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Snapshot",
                            "operation": "Write Snapshot",
                            "description": "Creates or updates a snapshot in the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/snapshots/archive/action",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Snapshot",
                            "operation": "Archive Snapshot",
                            "description": "Modifies archival state for an existing snapshot in the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/featureFlags/read",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Feature Flag",
                            "operation": "Read Feature Flag",
                            "description": "Reads a feature flag from the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/featureFlags/write",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Feature Flag",
                            "operation": "Write Feature Flag",
                            "description": "Creates or updates a feature flag in the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/featureFlags/delete",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Feature Flag",
                            "operation": "Delete Feature Flag",
                            "description": "Deletes an existing feature flag from the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/featureFlags/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Feature Flag",
                            "operation": "Act Upon and Read Feature Flag",
                            "description": "Performs an action on an existing feature flag from the configuration store. This also grants the ability to read feature flags."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/featureFlags/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Feature Flag",
                            "operation": "Write Feature Flag",
                            "description": "Creates or updates a feature flag in the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/featureFlags/delete",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Feature Flag",
                            "operation": "Delete Feature Flag",
                            "description": "Deletes an existing feature flag from the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterAssociationProxies/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Network Security Perimeter Association Proxy",
                            "operation": "Get Network Security Perimeter Association Proxy or List Network Security Perimeter Association Proxies",
                            "description": "Get the properties of the specific network security perimeter association proxy or lists all the network security perimeter association proxies under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterAssociationProxies/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Network Security Perimeter Association Proxy",
                            "operation": "Create or Update Network Security Perimeter Association Proxy",
                            "description": "Create or update a network security perimeter association proxy under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterAssociationProxies/delete",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Network Security Perimeter Association Proxy",
                            "operation": "Delete Network Security Perimeter Association Proxy",
                            "description": "Delete a network security perimeter association proxy under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Network Security Perimeter Configuration",
                            "operation": "Get Network Security Perimeter Configuration or List Network Security Perimeter Configurations",
                            "description": "Get the properties of the specific network security perimeter configuration or lists all the network security perimeter configurations under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations/reconcile/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Network Security Perimeter Configuration",
                            "operation": "Reconcile Network Security Perimeter Configuration",
                            "description": "Reconcile a network security perimeter configuration under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/locations/notifyNetworkSecurityPerimeterUpdatesAvailable/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": null,
                            "operation": "Notify Network Security Perimeter Updates Available",
                            "description": "Receive network security perimeter update notifications."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/joinPerimeter/action",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Configuration Store",
                            "operation": "Join Network Security Perimeter",
                            "description": "Determines if a user is allowed to associate an Azure App Configuration with a Network Security Perimeter."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/experimentation/read",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Experimentation",
                            "operation": "Get Experimentation or List Experimentation",
                            "description": "Gets the properties of experimentation or lists experimentation under the specified configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/experimentation/write",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Experimentation",
                            "operation": "Create Experimentation",
                            "description": "Creates experimentation with the specified parameters."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/experimentation/delete",
                          "isDataAction": false,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Experimentation",
                            "operation": "Delete Experimentation",
                            "description": "Deletes experimentation."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/schemas/read",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Schema",
                            "operation": "Read Schema",
                            "description": "Reads a schema from the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/schemas/write",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Schema",
                            "operation": "Write Schema",
                            "description": "Creates or updates a schema in the configuration store."
                          },
                          "properties": null
                        },
                        {
                          "name": "Microsoft.AppConfiguration/configurationStores/schemas/delete",
                          "isDataAction": true,
                          "display": {
                            "provider": "Microsoft App Configuration",
                            "resource": "Schema",
                            "operation": "Delete Schema",
                            "description": "Deletes an existing schema from the configuration store."
                          },
                          "properties": null
                        }
                      ],
                      "nextLink": null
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
          "operationId": "Operations_RegionalCheckNameAvailability",
          "method": "POST",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.AppConfiguration/locations/{location}/checkNameAvailability",
          "phase": "preflight-discovery",
          "resourceType": "Microsoft.AppConfiguration/checkNameAvailability",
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
          "sourceLabel": "routes.tsp:53",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/routes.tsp#L53",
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
                "total": 2,
                "exercised": 2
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
              "sampleValue": "2025-06-01-preview"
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
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "eastus2"
            },
            {
              "name": "name",
              "in": "body",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "type",
              "in": "body",
              "required": true,
              "type": "ConfigurationResourceType",
              "secret": false,
              "exercised": true,
              "sampleValue": "Microsoft.AppConfiguration/configurationStores"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "POST",
              "status": 200,
              "durationMs": 616,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/checkNameAvailability?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Operations_RegionalCheckNameAvailability",
              "content": {
                "title": "Operations_RegionalCheckNameAvailability",
                "operationId": "Operations_RegionalCheckNameAvailability",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "location": "eastus2",
                  "checkNameAvailabilityParameters": {
                    "type": "Microsoft.AppConfiguration/configurationStores",
                    "name": "bbxappcfg809979"
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "nameAvailable": true,
                      "message": "The specified name is available.",
                      "reason": null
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
          "operationId": "ConfigurationStores_Create",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}",
          "phase": "create",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 201,
          "observedLro": {
            "detected": true,
            "pollCount": 3,
            "pollingHeaderUsed": "azure-asyncoperation",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "ConfigurationStore.tsp:53",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L53",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 21,
            "exercised": 11,
            "percent": 52.4,
            "requiredTotal": 6,
            "requiredExercised": 6,
            "requiredPercent": 100,
            "optionalTotal": 15,
            "optionalExercised": 5,
            "optionalPercent": 33.3,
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
                "total": 17,
                "exercised": 7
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "properties.encryption.keyVaultProperties.keyIdentifier",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.encryption.keyVaultProperties.identityClientId",
              "in": "body",
              "required": false,
              "type": "string",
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
              "name": "properties.disableLocalAuth",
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
              "exercised": true,
              "sampleValue": "1"
            },
            {
              "name": "properties.defaultKeyValueRevisionRetentionPeriodInSeconds",
              "in": "body",
              "required": false,
              "type": "int64",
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
              "name": "properties.dataPlaneProxy.authenticationMode",
              "in": "body",
              "required": false,
              "type": "AuthenticationMode",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.dataPlaneProxy.privateLinkDelegation",
              "in": "body",
              "required": false,
              "type": "PrivateLinkDelegation",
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
              "name": "properties.telemetry.resourceId",
              "in": "body",
              "required": false,
              "type": "armResourceIdentifier",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.azureFrontDoor.resourceId",
              "in": "body",
              "required": false,
              "type": "armResourceIdentifier",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.type",
              "in": "body",
              "required": false,
              "type": "IdentityType",
              "secret": false,
              "exercised": true,
              "sampleValue": "SystemAssigned, UserAssigned"
            },
            {
              "name": "identity.userAssignedIdentities",
              "in": "body",
              "required": false,
              "type": "Record\u003cUserIdentity\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"/subscriptions/00000000-0000-0000-0000-000000000000/resourcegroups/..."
            },
            {
              "name": "sku.name",
              "in": "body",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "Standard"
            },
            {
              "name": "tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"env\":\"blackbox-pilot\"}"
            },
            {
              "name": "location",
              "in": "body",
              "required": true,
              "type": "azureLocation",
              "secret": false,
              "exercised": true,
              "sampleValue": "eastus2"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 201,
              "durationMs": 1514,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979?api-version=2025-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 782,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcw.DUaJQzabpSxWqtSnWy_Mjg4lMxPllpPZzDrcQWf_jLk?api-version=2025-06-01-preview\u0026t=639305047448779230\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 499,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcw.DUaJQzabpSxWqtSnWy_Mjg4lMxPllpPZzDrcQWf_jLk?api-version=2025-06-01-preview\u0026t=639305047448779230\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 556,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcw.DUaJQzabpSxWqtSnWy_Mjg4lMxPllpPZzDrcQWf_jLk?api-version=2025-06-01-preview\u0026t=639305047448779230\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "final-get",
              "method": "GET",
              "status": 200,
              "durationMs": 544,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_Create_StandardStore",
              "content": {
                "title": "ConfigurationStores_Create (StandardStore)",
                "operationId": "ConfigurationStores_Create",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "configStoreCreationParameters": {
                    "location": "eastus2",
                    "tags": {
                      "env": "blackbox-pilot"
                    },
                    "properties": {
                      "publicNetworkAccess": "Enabled",
                      "softDeleteRetentionInDays": 1
                    },
                    "sku": {
                      "name": "Standard"
                    },
                    "identity": {
                      "type": "SystemAssigned, UserAssigned",
                      "userAssignedIdentities": {
                        "/subscriptions/00000000-0000-0000-0000-000000000000/resourcegroups/contosoResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/bbx-uami-772b9a": {}
                      }
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores",
                      "location": "eastus2",
                      "identity": {
                        "type": "SystemAssigned, UserAssigned",
                        "userAssignedIdentities": {
                          "/subscriptions/00000000-0000-0000-0000-000000000000/resourcegroups/contosoResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/bbx-uami-772b9a": {
                            "principalId": "22222222-2222-2222-2222-222222222222",
                            "clientId": "33333333-3333-3333-3333-333333333333"
                          }
                        },
                        "principalId": "22222222-2222-2222-2222-222222222222",
                        "tenantId": "11111111-1111-1111-1111-111111111111"
                      },
                      "properties": {
                        "provisioningState": "Succeeded",
                        "creationDate": "2026-11-17T17:32:24+08:00",
                        "endpoint": "https://bbxappcfg809979.azconfig.io",
                        "encryption": {
                          "keyVaultProperties": null
                        },
                        "privateEndpointConnections": null,
                        "publicNetworkAccess": "Enabled",
                        "disableLocalAuth": false,
                        "softDeleteRetentionInDays": 1,
                        "defaultKeyValueRevisionRetentionPeriodInSeconds": 2592000,
                        "enablePurgeProtection": false,
                        "dataPlaneProxy": {
                          "authenticationMode": "Local",
                          "privateLinkDelegation": "Disabled"
                        },
                        "telemetry": {
                          "resourceId": null
                        },
                        "managedOnBehalfOfConfiguration": null,
                        "azureFrontDoor": {
                          "resourceId": null
                        }
                      },
                      "sku": {
                        "name": "standard"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-11-17T17:32:24+08:00",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-11-17T17:32:24+08:00"
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979",
                      "name": "bbxappcfg809979",
                      "tags": {
                        "env": "blackbox-pilot"
                      }
                    }
                  },
                  "201": {
                    "headers": {
                      "retry-after": "10",
                      "Azure-AsyncOperation": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcw.DUaJQzabpSxWqtSnWy_Mjg4lMxPllpPZzDrcQWf_jLk?api-version=2025-06-01-preview\u0026t=639305047448779230\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
                    },
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores",
                      "location": "eastus2",
                      "identity": {
                        "type": "SystemAssigned, UserAssigned",
                        "userAssignedIdentities": {
                          "/subscriptions/00000000-0000-0000-0000-000000000000/resourcegroups/contosoResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/bbx-uami-772b9a": {}
                        },
                        "principalId": "22222222-2222-2222-2222-222222222222",
                        "tenantId": "11111111-1111-1111-1111-111111111111"
                      },
                      "properties": {
                        "provisioningState": "Creating",
                        "creationDate": "2026-11-17T17:32:24.8385786+08:00",
                        "endpoint": null,
                        "encryption": null,
                        "privateEndpointConnections": null,
                        "disableLocalAuth": null,
                        "softDeleteRetentionInDays": null,
                        "defaultKeyValueRevisionRetentionPeriodInSeconds": null,
                        "enablePurgeProtection": null,
                        "dataPlaneProxy": null,
                        "telemetry": null,
                        "managedOnBehalfOfConfiguration": null,
                        "azureFrontDoor": null
                      },
                      "sku": {
                        "name": "Standard"
                      },
                      "systemData": null,
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979",
                      "name": "bbxappcfg809979",
                      "tags": {
                        "env": "blackbox-pilot"
                      }
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200",
                "201"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "ConfigurationStores_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}",
          "phase": "read",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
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
          "sourceLabel": "ConfigurationStore.tsp:48",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L48",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 510,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_Get",
              "content": {
                "title": "ConfigurationStores_Get",
                "operationId": "ConfigurationStores_Get",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979"
                },
                "responses": {
                  "200": {
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores",
                      "location": "eastus2",
                      "identity": {
                        "type": "SystemAssigned, UserAssigned",
                        "userAssignedIdentities": {
                          "/subscriptions/00000000-0000-0000-0000-000000000000/resourcegroups/contosoResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/bbx-uami-772b9a": {
                            "principalId": "22222222-2222-2222-2222-222222222222",
                            "clientId": "33333333-3333-3333-3333-333333333333"
                          }
                        },
                        "principalId": "22222222-2222-2222-2222-222222222222",
                        "tenantId": "11111111-1111-1111-1111-111111111111"
                      },
                      "properties": {
                        "provisioningState": "Succeeded",
                        "creationDate": "2026-11-17T17:32:24+08:00",
                        "endpoint": "https://bbxappcfg809979.azconfig.io",
                        "encryption": {
                          "keyVaultProperties": null
                        },
                        "privateEndpointConnections": null,
                        "publicNetworkAccess": "Enabled",
                        "disableLocalAuth": false,
                        "softDeleteRetentionInDays": 1,
                        "defaultKeyValueRevisionRetentionPeriodInSeconds": 2592000,
                        "enablePurgeProtection": false,
                        "dataPlaneProxy": {
                          "authenticationMode": "Local",
                          "privateLinkDelegation": "Disabled"
                        },
                        "telemetry": {
                          "resourceId": null
                        },
                        "managedOnBehalfOfConfiguration": null,
                        "azureFrontDoor": {
                          "resourceId": null
                        }
                      },
                      "sku": {
                        "name": "standard"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-11-17T17:32:24+08:00",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-11-17T17:32:24+08:00"
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979",
                      "name": "bbxappcfg809979",
                      "tags": {
                        "env": "blackbox-pilot"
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
          "operationId": "ConfigurationStores_List",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.AppConfiguration/configurationStores",
          "phase": "list",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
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
          "sourceLabel": "ConfigurationStore.tsp:104",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L104",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "$skipToken",
              "in": "query",
              "required": false,
              "type": "string",
              "secret": true,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 705,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/configurationStores?api-version=2025-06-01-preview"
            },
            {
              "step": "next-page",
              "method": "GET",
              "status": 200,
              "durationMs": 616,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/configurationStores?api-version=2025-06-01-preview\u0026%24skiptoken=\u003credacted\u003e"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_List",
              "content": {
                "title": "ConfigurationStores_List",
                "operationId": "ConfigurationStores_List",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "type": "Microsoft.AppConfiguration/configurationStores",
                          "location": "eastus2",
                          "identity": {
                            "type": "SystemAssigned, UserAssigned",
                            "userAssignedIdentities": {
                              "/subscriptions/00000000-0000-0000-0000-000000000000/resourcegroups/contosoResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/bbx-uami-772b9a": {
                                "principalId": "22222222-2222-2222-2222-222222222222",
                                "clientId": "33333333-3333-3333-3333-333333333333"
                              }
                            },
                            "principalId": "22222222-2222-2222-2222-222222222222",
                            "tenantId": "11111111-1111-1111-1111-111111111111"
                          },
                          "properties": {
                            "provisioningState": "Succeeded",
                            "creationDate": "2026-11-17T17:32:24+08:00",
                            "endpoint": "https://bbxappcfg809979.azconfig.io",
                            "encryption": {
                              "keyVaultProperties": null
                            },
                            "privateEndpointConnections": null,
                            "publicNetworkAccess": "Enabled",
                            "disableLocalAuth": false,
                            "softDeleteRetentionInDays": 1,
                            "defaultKeyValueRevisionRetentionPeriodInSeconds": 2592000,
                            "enablePurgeProtection": false,
                            "dataPlaneProxy": {
                              "authenticationMode": "Local",
                              "privateLinkDelegation": "Disabled"
                            },
                            "telemetry": {
                              "resourceId": null
                            },
                            "managedOnBehalfOfConfiguration": null,
                            "azureFrontDoor": {
                              "resourceId": null
                            }
                          },
                          "sku": {
                            "name": "standard"
                          },
                          "systemData": {
                            "createdBy": "user@contoso.com",
                            "createdByType": "User",
                            "createdAt": "2026-11-17T17:32:24+08:00",
                            "lastModifiedBy": "user@contoso.com",
                            "lastModifiedByType": "User",
                            "lastModifiedAt": "2026-11-17T17:32:24+08:00"
                          },
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979",
                          "name": "bbxappcfg809979",
                          "tags": {
                            "env": "blackbox-pilot"
                          }
                        }
                      ],
                      "nextLink": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/configurationStores?api-version=2025-06-01-preview\u0026%24skiptoken=\u003credacted\u003e"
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
          "operationId": "ConfigurationStores_ListByResourceGroup",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores",
          "phase": "list",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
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
          "sourceLabel": "ConfigurationStore.tsp:90",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L90",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "$skipToken",
              "in": "query",
              "required": false,
              "type": "string",
              "secret": true,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 562,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores?api-version=2025-06-01-preview"
            },
            {
              "step": "next-page",
              "method": "GET",
              "status": 200,
              "durationMs": 516,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores?api-version=2025-06-01-preview\u0026%24skiptoken=\u003credacted\u003e"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_ListByResourceGroup",
              "content": {
                "title": "ConfigurationStores_ListByResourceGroup",
                "operationId": "ConfigurationStores_ListByResourceGroup",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "type": "Microsoft.AppConfiguration/configurationStores",
                          "location": "eastus2",
                          "identity": {
                            "type": "SystemAssigned, UserAssigned",
                            "userAssignedIdentities": {
                              "/subscriptions/00000000-0000-0000-0000-000000000000/resourcegroups/contosoResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/bbx-uami-772b9a": {
                                "principalId": "22222222-2222-2222-2222-222222222222",
                                "clientId": "33333333-3333-3333-3333-333333333333"
                              }
                            },
                            "principalId": "22222222-2222-2222-2222-222222222222",
                            "tenantId": "11111111-1111-1111-1111-111111111111"
                          },
                          "properties": {
                            "provisioningState": "Succeeded",
                            "creationDate": "2026-11-17T17:32:24+08:00",
                            "endpoint": "https://bbxappcfg809979.azconfig.io",
                            "encryption": {
                              "keyVaultProperties": null
                            },
                            "privateEndpointConnections": null,
                            "publicNetworkAccess": "Enabled",
                            "disableLocalAuth": false,
                            "softDeleteRetentionInDays": 1,
                            "defaultKeyValueRevisionRetentionPeriodInSeconds": 2592000,
                            "enablePurgeProtection": false,
                            "dataPlaneProxy": {
                              "authenticationMode": "Local",
                              "privateLinkDelegation": "Disabled"
                            },
                            "telemetry": {
                              "resourceId": null
                            },
                            "managedOnBehalfOfConfiguration": null,
                            "azureFrontDoor": {
                              "resourceId": null
                            }
                          },
                          "sku": {
                            "name": "standard"
                          },
                          "systemData": {
                            "createdBy": "user@contoso.com",
                            "createdByType": "User",
                            "createdAt": "2026-11-17T17:32:24+08:00",
                            "lastModifiedBy": "user@contoso.com",
                            "lastModifiedByType": "User",
                            "lastModifiedAt": "2026-11-17T17:32:24+08:00"
                          },
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979",
                          "name": "bbxappcfg809979",
                          "tags": {
                            "env": "blackbox-pilot"
                          }
                        }
                      ],
                      "nextLink": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores?api-version=2025-06-01-preview\u0026%24skiptoken=\u003credacted\u003e"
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
          "operationId": "PrivateEndpointConnections_ListByConfigurationStore",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateEndpointConnections",
          "phase": "list",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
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
          "sourceLabel": "PrivateEndpointConnection.tsp:59",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateEndpointConnection.tsp#L59",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 583,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateEndpointConnections?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "PrivateEndpointConnections_ListByConfigurationStore",
              "content": {
                "title": "PrivateEndpointConnections_ListByConfigurationStore",
                "operationId": "PrivateEndpointConnections_ListByConfigurationStore",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "type": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections",
                          "properties": {
                            "provisioningState": "Succeeded",
                            "privateEndpoint": {
                              "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.Network/privateEndpoints/bbx-pe-5c02dd"
                            },
                            "privateLinkServiceConnectionState": {
                              "status": "Approved",
                              "description": "Auto-Approved",
                              "actionsRequired": "None"
                            }
                          },
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateEndpointConnections/bbx-pe-5c02dd-conn",
                          "name": "bbx-pe-5c02dd-conn"
                        }
                      ],
                      "nextLink": null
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
          "operationId": "PrivateLinkResources_ListByConfigurationStore",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateLinkResources",
          "phase": "list",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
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
          "sourceLabel": "PrivateLinkResource.tsp:38",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateLinkResource.tsp#L38",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 578,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateLinkResources?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "PrivateLinkResources_ListByConfigurationStore",
              "content": {
                "title": "PrivateLinkResources_ListByConfigurationStore",
                "operationId": "PrivateLinkResources_ListByConfigurationStore",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateLinkResources/configurationStores",
                          "name": "configurationStores",
                          "type": "Microsoft.AppConfiguration/configurationStores/privateLinkResources",
                          "properties": {
                            "groupId": "configurationStores",
                            "requiredMembers": [
                              "configurationStores"
                            ],
                            "requiredZoneNames": [
                              "privatelink.azconfig.io"
                            ]
                          }
                        }
                      ],
                      "nextLink": null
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
          "operationId": "Replicas_ListByConfigurationStore",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/replicas",
          "phase": "list",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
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
          "sourceLabel": "Replica.tsp:63",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Replica.tsp#L63",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "$skipToken",
              "in": "query",
              "required": false,
              "type": "string",
              "secret": true,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 547,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/replicas?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Replicas_ListByConfigurationStore",
              "content": {
                "title": "Replicas_ListByConfigurationStore",
                "operationId": "Replicas_ListByConfigurationStore",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/replicas/repeastus",
                          "name": "repeastus",
                          "type": "Microsoft.AppConfiguration/configurationStores/replicas",
                          "location": "eastus",
                          "properties": {
                            "endpoint": "https://bbxappcfg809979-repeastus.azconfig.io",
                            "provisioningState": "Succeeded"
                          },
                          "systemData": {
                            "createdBy": "user@contoso.com",
                            "createdByType": "User",
                            "createdAt": "2026-11-17T17:40:33+08:00",
                            "lastModifiedBy": "user@contoso.com",
                            "lastModifiedByType": "User",
                            "lastModifiedAt": "2026-11-17T17:40:33+08:00"
                          }
                        }
                      ],
                      "nextLink": null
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
          "operationId": "ConfigurationStores_Update",
          "method": "PATCH",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}",
          "phase": "update",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0,
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "ConfigurationStore.tsp:63",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L63",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 18,
            "exercised": 6,
            "percent": 33.3,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 14,
            "optionalExercised": 2,
            "optionalPercent": 14.3,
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
                "total": 14,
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "properties.encryption.keyVaultProperties.keyIdentifier",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.encryption.keyVaultProperties.identityClientId",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.disableLocalAuth",
              "in": "body",
              "required": false,
              "type": "boolean",
              "secret": false,
              "exercised": true,
              "sampleValue": "false"
            },
            {
              "name": "properties.publicNetworkAccess",
              "in": "body",
              "required": false,
              "type": "PublicNetworkAccess",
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
              "name": "properties.dataPlaneProxy.authenticationMode",
              "in": "body",
              "required": false,
              "type": "AuthenticationMode",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.dataPlaneProxy.privateLinkDelegation",
              "in": "body",
              "required": false,
              "type": "PrivateLinkDelegation",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.defaultKeyValueRevisionRetentionPeriodInSeconds",
              "in": "body",
              "required": false,
              "type": "int64",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.telemetry.resourceId",
              "in": "body",
              "required": false,
              "type": "armResourceIdentifier",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.azureFrontDoor.resourceId",
              "in": "body",
              "required": false,
              "type": "armResourceIdentifier",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.type",
              "in": "body",
              "required": false,
              "type": "IdentityType",
              "secret": false,
              "exercised": false
            },
            {
              "name": "identity.userAssignedIdentities",
              "in": "body",
              "required": false,
              "type": "Record\u003cUserIdentity\u003e",
              "secret": false,
              "exercised": false
            },
            {
              "name": "sku.name",
              "in": "body",
              "required": false,
              "type": "string",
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
              "sampleValue": "{\"updated\":\"true\",\"env\":\"blackbox-pilot\"}"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PATCH",
              "status": 200,
              "durationMs": 608,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_Update",
              "content": {
                "title": "ConfigurationStores_Update",
                "operationId": "ConfigurationStores_Update",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "configStoreUpdateParameters": {
                    "tags": {
                      "updated": "true",
                      "env": "blackbox-pilot"
                    },
                    "properties": {
                      "disableLocalAuth": false
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores",
                      "location": "eastus2",
                      "identity": {
                        "type": "SystemAssigned, UserAssigned",
                        "userAssignedIdentities": {
                          "/subscriptions/00000000-0000-0000-0000-000000000000/resourcegroups/contosoResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/bbx-uami-772b9a": {
                            "principalId": "22222222-2222-2222-2222-222222222222",
                            "clientId": "33333333-3333-3333-3333-333333333333"
                          }
                        },
                        "principalId": "22222222-2222-2222-2222-222222222222",
                        "tenantId": "11111111-1111-1111-1111-111111111111"
                      },
                      "properties": {
                        "provisioningState": "Succeeded",
                        "creationDate": "2026-11-17T17:32:24+08:00",
                        "endpoint": "https://bbxappcfg809979.azconfig.io",
                        "encryption": {
                          "keyVaultProperties": null
                        },
                        "privateEndpointConnections": null,
                        "publicNetworkAccess": "Enabled",
                        "disableLocalAuth": false,
                        "softDeleteRetentionInDays": 1,
                        "defaultKeyValueRevisionRetentionPeriodInSeconds": 2592000,
                        "enablePurgeProtection": false,
                        "dataPlaneProxy": {
                          "authenticationMode": "Local",
                          "privateLinkDelegation": "Disabled"
                        },
                        "telemetry": {
                          "resourceId": null
                        },
                        "managedOnBehalfOfConfiguration": null,
                        "azureFrontDoor": {
                          "resourceId": null
                        }
                      },
                      "sku": {
                        "name": "standard"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-11-17T17:32:24+08:00",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-11-17T17:34:35.7754828+08:00"
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979",
                      "name": "bbxappcfg809979",
                      "tags": {
                        "updated": "true",
                        "env": "blackbox-pilot"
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
          "operationId": "ConfigurationStores_ListKeys",
          "method": "POST",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/listKeys",
          "phase": "action",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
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
          "sourceLabel": "ConfigurationStore.tsp:119",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L119",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "$skipToken",
              "in": "query",
              "required": false,
              "type": "string",
              "secret": true,
              "exercised": false
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "POST",
              "status": 200,
              "durationMs": 604,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/listKeys?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_ListKeys",
              "content": {
                "title": "ConfigurationStores_ListKeys",
                "operationId": "ConfigurationStores_ListKeys",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "4e4l",
                          "name": "Primary",
                          "value": "\u003credacted\u003e",
                          "connectionString": "Endpoint=https://contoso.azconfig.io;Id=0000;Secret=\u003credacted\u003e",
                          "lastModified": "2026-11-17T17:32:24+08:00",
                          "readOnly": false
                        },
                        {
                          "id": "EyN4",
                          "name": "Secondary",
                          "value": "\u003credacted\u003e",
                          "connectionString": "Endpoint=https://contoso.azconfig.io;Id=0000;Secret=\u003credacted\u003e",
                          "lastModified": "2026-11-17T17:32:24+08:00",
                          "readOnly": false
                        },
                        {
                          "id": "KbDl",
                          "name": "Primary Read Only",
                          "value": "\u003credacted\u003e",
                          "connectionString": "Endpoint=https://contoso.azconfig.io;Id=0000;Secret=\u003credacted\u003e",
                          "lastModified": "2026-11-17T17:32:24+08:00",
                          "readOnly": true
                        },
                        {
                          "id": "2P68",
                          "name": "Secondary Read Only",
                          "value": "\u003credacted\u003e",
                          "connectionString": "Endpoint=https://contoso.azconfig.io;Id=0000;Secret=\u003credacted\u003e",
                          "lastModified": "2026-11-17T17:32:24+08:00",
                          "readOnly": true
                        }
                      ],
                      "nextLink": null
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
          "operationId": "ConfigurationStores_RegenerateKey",
          "method": "POST",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/regenerateKey",
          "phase": "action",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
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
          "sourceLabel": "ConfigurationStore.tsp:136",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L136",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 5,
            "exercised": 5,
            "percent": 100,
            "requiredTotal": 4,
            "requiredExercised": 4,
            "requiredPercent": 100,
            "optionalTotal": 1,
            "optionalExercised": 1,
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "id",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "2P68"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "POST",
              "status": 200,
              "durationMs": 555,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/regenerateKey?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_RegenerateKey",
              "content": {
                "title": "ConfigurationStores_RegenerateKey",
                "operationId": "ConfigurationStores_RegenerateKey",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "regenerateKeyParameters": {
                    "id": "2P68"
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/5SG",
                      "name": "Secondary Read Only",
                      "value": "\u003credacted\u003e",
                      "connectionString": "Endpoint=https://contoso.azconfig.io;Id=0000;Secret=\u003credacted\u003e",
                      "lastModified": "2026-11-17T17:34:44.7235594+08:00",
                      "readOnly": true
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
          "operationId": "KeyValues_CreateOrUpdate",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/keyValues/{keyValueName}",
          "phase": "create",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/keyValues",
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
          "sourceLabel": "KeyValue.tsp:38",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/KeyValue.tsp#L38",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 8,
            "exercised": 8,
            "percent": 100,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 3,
            "optionalExercised": 3,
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
                "total": 3,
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "keyValueName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "myKey$myLabel"
            },
            {
              "name": "properties.value",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "hello-blackbox"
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
              "name": "properties.tags",
              "in": "body",
              "required": false,
              "type": "Record\u003cstring\u003e",
              "secret": false,
              "exercised": true,
              "sampleValue": "{\"stage\":\"pilot\"}"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 200,
              "durationMs": 680,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/keyValues/myKey%24myLabel?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "KeyValues_CreateOrUpdate",
              "content": {
                "title": "KeyValues_CreateOrUpdate",
                "operationId": "KeyValues_CreateOrUpdate",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "keyValueName": "myKey$myLabel",
                  "keyValueParameters": {
                    "properties": {
                      "tags": {
                        "stage": "pilot"
                      },
                      "value": "hello-blackbox",
                      "contentType": "text/plain"
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores/keyValues",
                      "properties": {
                        "key": "myKey",
                        "label": "myLabel",
                        "value": "hello-blackbox",
                        "contentType": "text/plain",
                        "eTag": "q6Sc7rFIkLpI_P7nATjKZXyMsVGOmRG774SUq0wFWbA",
                        "lastModified": "2026-11-17T17:34:49+08:00",
                        "locked": false,
                        "tags": {
                          "stage": "pilot"
                        }
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/keyValues/myKey$myLabel",
                      "name": "myKey$myLabel"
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
          "operationId": "PrivateEndpointConnections_CreateOrUpdate",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateEndpointConnections/{privateEndpointConnectionName}",
          "phase": "create",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 201,
          "observedLro": {
            "detected": true,
            "pollCount": 2,
            "pollingHeaderUsed": "azure-asyncoperation",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "PrivateEndpointConnection.tsp:38",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateEndpointConnection.tsp#L38",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 8,
            "exercised": 7,
            "percent": 87.5,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 3,
            "optionalExercised": 2,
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
                "total": 3,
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "privateEndpointConnectionName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-pe-5c02dd-conn"
            },
            {
              "name": "properties.privateEndpoint.id",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": false
            },
            {
              "name": "properties.privateLinkServiceConnectionState.status",
              "in": "body",
              "required": false,
              "type": "ConnectionStatus",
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
              "sampleValue": "Approved by blackbox test"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 201,
              "durationMs": 621,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateEndpointConnections/bbx-pe-5c02dd-conn?api-version=2025-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 486,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9wcml2YXRlRW5kcG9pbnRDb25uZWN0aW9ucw.d5rv5OidIDUubcL2Berh43Afam4kemjETeGJjrTIVjU?api-version=2025-06-01-preview\u0026t=639305051563091949\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 501,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9wcml2YXRlRW5kcG9pbnRDb25uZWN0aW9ucw.d5rv5OidIDUubcL2Berh43Afam4kemjETeGJjrTIVjU?api-version=2025-06-01-preview\u0026t=639305051563091949\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "final-get",
              "method": "GET",
              "status": 200,
              "durationMs": 459,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateEndpointConnections/bbx-pe-5c02dd-conn?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "PrivateEndpointConnections_CreateOrUpdate",
              "content": {
                "title": "PrivateEndpointConnections_CreateOrUpdate",
                "operationId": "PrivateEndpointConnections_CreateOrUpdate",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "privateEndpointConnectionName": "bbx-pe-5c02dd-conn",
                  "privateEndpointConnection": {
                    "properties": {
                      "privateLinkServiceConnectionState": {
                        "status": "Approved",
                        "description": "Approved by blackbox test"
                      }
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections",
                      "properties": {
                        "provisioningState": "Succeeded",
                        "privateEndpoint": {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.Network/privateEndpoints/bbx-pe-5c02dd"
                        },
                        "privateLinkServiceConnectionState": {
                          "status": "Approved",
                          "description": "Approved by blackbox test",
                          "actionsRequired": "None"
                        }
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateEndpointConnections/bbx-pe-5c02dd-conn",
                      "name": "bbx-pe-5c02dd-conn"
                    }
                  },
                  "201": {
                    "headers": {
                      "retry-after": "10",
                      "Azure-AsyncOperation": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9wcml2YXRlRW5kcG9pbnRDb25uZWN0aW9ucw.d5rv5OidIDUubcL2Berh43Afam4kemjETeGJjrTIVjU?api-version=2025-06-01-preview\u0026t=639305051563091949\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
                    },
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections",
                      "properties": {
                        "provisioningState": "Updating",
                        "privateEndpoint": null,
                        "privateLinkServiceConnectionState": {
                          "status": "Approved",
                          "description": "Approved by blackbox test"
                        }
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateEndpointConnections/bbx-pe-5c02dd-conn",
                      "name": "bbx-pe-5c02dd-conn"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200",
                "201"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Replicas_Create",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/replicas/{replicaName}",
          "phase": "create",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/replicas",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 201,
          "observedLro": {
            "detected": true,
            "pollCount": 5,
            "pollingHeaderUsed": "azure-asyncoperation",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "Replica.tsp:44",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Replica.tsp#L44",
          "discrepancyCount": 0,
          "parameterStats": {
            "total": 7,
            "exercised": 6,
            "percent": 85.7,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 2,
            "optionalExercised": 1,
            "optionalPercent": 50,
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
                "total": 2,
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "replicaName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "repeastus"
            },
            {
              "name": "properties",
              "in": "body",
              "required": false,
              "type": "ReplicaProperties",
              "secret": false,
              "exercised": false
            },
            {
              "name": "location",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "eastus"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "PUT",
              "status": 201,
              "durationMs": 775,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/replicas/repeastus?api-version=2025-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 584,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9yZXBsaWNhcw.9Iux148jPdFhmC8piRS0atB3GQvMP4LrmiqJ2VF-MoQ?api-version=2025-06-01-preview\u0026t=639305052292402260\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 497,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9yZXBsaWNhcw.9Iux148jPdFhmC8piRS0atB3GQvMP4LrmiqJ2VF-MoQ?api-version=2025-06-01-preview\u0026t=639305052292402260\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 560,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9yZXBsaWNhcw.9Iux148jPdFhmC8piRS0atB3GQvMP4LrmiqJ2VF-MoQ?api-version=2025-06-01-preview\u0026t=639305052292402260\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 513,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9yZXBsaWNhcw.9Iux148jPdFhmC8piRS0atB3GQvMP4LrmiqJ2VF-MoQ?api-version=2025-06-01-preview\u0026t=639305052292402260\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 636,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9yZXBsaWNhcw.9Iux148jPdFhmC8piRS0atB3GQvMP4LrmiqJ2VF-MoQ?api-version=2025-06-01-preview\u0026t=639305052292402260\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "final-get",
              "method": "GET",
              "status": 200,
              "durationMs": 464,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/replicas/repeastus?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Replicas_Create",
              "content": {
                "title": "Replicas_Create",
                "operationId": "Replicas_Create",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "replicaName": "repeastus",
                  "replicaCreationParameters": {
                    "location": "eastus"
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/replicas/repeastus",
                      "name": "repeastus",
                      "type": "Microsoft.AppConfiguration/configurationStores/replicas",
                      "location": "eastus",
                      "properties": {
                        "endpoint": "https://bbxappcfg809979-repeastus.azconfig.io",
                        "provisioningState": "Succeeded"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-11-17T17:40:33+08:00",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-11-17T17:40:33+08:00"
                      }
                    }
                  },
                  "201": {
                    "headers": {
                      "azure-asyncoperation": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9yZXBsaWNhcw.9Iux148jPdFhmC8piRS0atB3GQvMP4LrmiqJ2VF-MoQ?api-version=2025-06-01-preview\u0026t=639305052292402260\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e",
                      "retry-after": "10"
                    },
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/replicas/repeastus",
                      "name": "repeastus",
                      "type": "Microsoft.AppConfiguration/configurationStores/replicas",
                      "location": "eastus",
                      "properties": {
                        "endpoint": null,
                        "provisioningState": "Creating"
                      },
                      "systemData": null
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200",
                "201"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "Snapshots_Create",
          "method": "PUT",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}",
          "phase": "create",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/snapshots",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 201,
          "observedLro": {
            "detected": true,
            "pollCount": 5,
            "pollingHeaderUsed": "azure-asyncoperation",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "Snapshot.tsp:45",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L45",
          "discrepancyCount": 1,
          "parameterStats": {
            "total": 11,
            "exercised": 10,
            "percent": 90.9,
            "requiredTotal": 5,
            "requiredExercised": 5,
            "requiredPercent": 100,
            "optionalTotal": 6,
            "optionalExercised": 5,
            "optionalPercent": 83.3,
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "snapshotName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "snap01"
            },
            {
              "name": "properties.filters",
              "in": "body",
              "required": false,
              "type": "KeyValueFilter[]",
              "secret": false,
              "exercised": true,
              "sampleValue": "[{\"key\":\"myKey*\",\"label\":\"myLabel\"}]"
            },
            {
              "name": "properties.filters[].key",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "myKey*"
            },
            {
              "name": "properties.filters[].label",
              "in": "body",
              "required": false,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "myLabel"
            },
            {
              "name": "properties.compositionType",
              "in": "body",
              "required": false,
              "type": "CompositionType",
              "secret": false,
              "exercised": true,
              "sampleValue": "key"
            },
            {
              "name": "properties.retentionPeriod",
              "in": "body",
              "required": false,
              "type": "int64",
              "secret": false,
              "exercised": true,
              "sampleValue": "3600"
            },
            {
              "name": "properties.tags",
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
              "status": 201,
              "durationMs": 804,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/snapshots/snap01?api-version=2025-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 537,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9zbmFwc2hvdHM.Zd6uP1xvzkx6mZZq0_3hlWGtQh7uDAloHF1164tTWhE?api-version=2025-06-01-preview\u0026t=639305048993066816\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 477,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9zbmFwc2hvdHM.Zd6uP1xvzkx6mZZq0_3hlWGtQh7uDAloHF1164tTWhE?api-version=2025-06-01-preview\u0026t=639305048993066816\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 420,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9zbmFwc2hvdHM.Zd6uP1xvzkx6mZZq0_3hlWGtQh7uDAloHF1164tTWhE?api-version=2025-06-01-preview\u0026t=639305048993066816\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 308,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9zbmFwc2hvdHM.Zd6uP1xvzkx6mZZq0_3hlWGtQh7uDAloHF1164tTWhE?api-version=2025-06-01-preview\u0026t=639305048993066816\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 561,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9zbmFwc2hvdHM.Zd6uP1xvzkx6mZZq0_3hlWGtQh7uDAloHF1164tTWhE?api-version=2025-06-01-preview\u0026t=639305048993066816\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "final-get",
              "method": "GET",
              "status": 200,
              "durationMs": 508,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/snapshots/snap01?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Snapshots_Create",
              "content": {
                "title": "Snapshots_Create",
                "operationId": "Snapshots_Create",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "snapshotName": "snap01",
                  "body": {
                    "properties": {
                      "compositionType": "key",
                      "filters": [
                        {
                          "key": "myKey*",
                          "label": "myLabel"
                        }
                      ],
                      "retentionPeriod": 3600
                    }
                  }
                },
                "responses": {
                  "200": {
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores/snapshots",
                      "properties": {
                        "provisioningState": "Succeeded",
                        "status": "Ready",
                        "filters": [
                          {
                            "key": "myKey*",
                            "label": "myLabel"
                          }
                        ],
                        "compositionType": "Key",
                        "created": "2026-11-17T17:34:59+08:00",
                        "retentionPeriod": 3600,
                        "size": 1000,
                        "itemsCount": 1,
                        "tags": {},
                        "etag": "tggiqE1KJfioDcT5xeA_1gDRpfPWkP3URZcQS4lo-wE"
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/snapshots/snap01",
                      "name": "snap01"
                    }
                  },
                  "201": {
                    "headers": {
                      "azure-asyncoperation": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9zbmFwc2hvdHM.Zd6uP1xvzkx6mZZq0_3hlWGtQh7uDAloHF1164tTWhE?api-version=2025-06-01-preview\u0026t=639305048993066816\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e",
                      "retry-after": "10"
                    },
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores/snapshots",
                      "properties": {
                        "provisioningState": "Creating",
                        "status": "Provisioning",
                        "filters": [
                          {
                            "key": "myKey*",
                            "label": "myLabel"
                          }
                        ],
                        "compositionType": "key",
                        "created": "0001-01-01T08:00:00+08:00",
                        "retentionPeriod": 3600,
                        "size": 0,
                        "itemsCount": 0,
                        "tags": null,
                        "etag": null
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/snapshots/snap01",
                      "name": "snap01"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "200",
                "201"
              ],
              "missingDeclaredStatusCodes": [],
              "oavComplete": true,
              "oavIssues": []
            }
          ]
        },
        {
          "operationId": "KeyValues_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/keyValues/{keyValueName}",
          "phase": "read",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/keyValues",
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
          "sourceLabel": "KeyValue.tsp:32",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/KeyValue.tsp#L32",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "keyValueName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "myKey$myLabel"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 562,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/keyValues/myKey%24myLabel?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "KeyValues_Get",
              "content": {
                "title": "KeyValues_Get",
                "operationId": "KeyValues_Get",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "keyValueName": "myKey$myLabel"
                },
                "responses": {
                  "200": {
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores/keyValues",
                      "properties": {
                        "key": "myKey",
                        "label": "myLabel",
                        "value": "hello-blackbox",
                        "contentType": "text/plain",
                        "eTag": "q6Sc7rFIkLpI_P7nATjKZXyMsVGOmRG774SUq0wFWbA",
                        "lastModified": "2026-11-17T17:34:49+08:00",
                        "locked": false,
                        "tags": {
                          "stage": "pilot"
                        }
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/keyValues/myKey$myLabel",
                      "name": "myKey$myLabel"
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
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateEndpointConnections/{privateEndpointConnectionName}",
          "phase": "read",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections",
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
          "sourceLabel": "PrivateEndpointConnection.tsp:33",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateEndpointConnection.tsp#L33",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "privateEndpointConnectionName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-pe-5c02dd-conn"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 611,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateEndpointConnections/bbx-pe-5c02dd-conn?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "PrivateEndpointConnections_Get",
              "content": {
                "title": "PrivateEndpointConnections_Get",
                "operationId": "PrivateEndpointConnections_Get",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "privateEndpointConnectionName": "bbx-pe-5c02dd-conn"
                },
                "responses": {
                  "200": {
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections",
                      "properties": {
                        "provisioningState": "Succeeded",
                        "privateEndpoint": {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.Network/privateEndpoints/bbx-pe-5c02dd"
                        },
                        "privateLinkServiceConnectionState": {
                          "status": "Approved",
                          "description": "Auto-Approved",
                          "actionsRequired": "None"
                        }
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateEndpointConnections/bbx-pe-5c02dd-conn",
                      "name": "bbx-pe-5c02dd-conn"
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
          "operationId": "PrivateLinkResources_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateLinkResources/{groupName}",
          "phase": "read",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/privateLinkResources",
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
          "sourceLabel": "PrivateLinkResource.tsp:33",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateLinkResource.tsp#L33",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "groupName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "configurationStores"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 663,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateLinkResources/configurationStores?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "PrivateLinkResources_Get",
              "content": {
                "title": "PrivateLinkResources_Get",
                "operationId": "PrivateLinkResources_Get",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "groupName": "configurationStores"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateLinkResources/configurationStores",
                      "name": "configurationStores",
                      "type": "Microsoft.AppConfiguration/configurationStores/privateLinkResources",
                      "properties": {
                        "groupId": "configurationStores",
                        "requiredMembers": [
                          "configurationStores"
                        ],
                        "requiredZoneNames": [
                          "privatelink.azconfig.io"
                        ]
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
          "operationId": "Replicas_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/replicas/{replicaName}",
          "phase": "read",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/replicas",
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
          "sourceLabel": "Replica.tsp:39",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Replica.tsp#L39",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "replicaName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "repeastus"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 596,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/replicas/repeastus?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Replicas_Get",
              "content": {
                "title": "Replicas_Get",
                "operationId": "Replicas_Get",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "replicaName": "repeastus"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/replicas/repeastus",
                      "name": "repeastus",
                      "type": "Microsoft.AppConfiguration/configurationStores/replicas",
                      "location": "eastus",
                      "properties": {
                        "endpoint": "https://bbxappcfg809979-repeastus.azconfig.io",
                        "provisioningState": "Succeeded"
                      },
                      "systemData": {
                        "createdBy": "user@contoso.com",
                        "createdByType": "User",
                        "createdAt": "2026-11-17T17:40:33+08:00",
                        "lastModifiedBy": "user@contoso.com",
                        "lastModifiedByType": "User",
                        "lastModifiedAt": "2026-11-17T17:40:33+08:00"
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
          "operationId": "Snapshots_Get",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}",
          "phase": "read",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/snapshots",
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
          "sourceLabel": "Snapshot.tsp:40",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L40",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "snapshotName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "snap01"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 728,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/snapshots/snap01?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "Snapshots_Get",
              "content": {
                "title": "Snapshots_Get",
                "operationId": "Snapshots_Get",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "snapshotName": "snap01"
                },
                "responses": {
                  "200": {
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores/snapshots",
                      "properties": {
                        "provisioningState": "Succeeded",
                        "status": "Ready",
                        "filters": [
                          {
                            "key": "myKey*",
                            "label": "myLabel"
                          }
                        ],
                        "compositionType": "Key",
                        "created": "2026-11-17T17:34:59+08:00",
                        "retentionPeriod": 3600,
                        "size": 1000,
                        "itemsCount": 1,
                        "tags": {},
                        "etag": "tggiqE1KJfioDcT5xeA_1gDRpfPWkP3URZcQS4lo-wE"
                      },
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/snapshots/snap01",
                      "name": "snap01"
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
          "operationId": "KeyValues_Delete",
          "method": "DELETE",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/keyValues/{keyValueName}",
          "phase": "delete",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/keyValues",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 204,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "KeyValue.tsp:47",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/KeyValue.tsp#L47",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "keyValueName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "myKey$myLabel"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "DELETE",
              "status": 204,
              "durationMs": 634,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/keyValues/myKey%24myLabel?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "KeyValues_Delete",
              "content": {
                "title": "KeyValues_Delete",
                "operationId": "KeyValues_Delete",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "keyValueName": "myKey$myLabel"
                },
                "responses": {
                  "204": {}
                }
              },
              "observedStatusCodes": [
                "204"
              ],
              "missingDeclaredStatusCodes": [
                "200",
                "202"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [204], missing declared 2xx status code(s) [200, 202] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "PrivateEndpointConnections_Delete",
          "method": "DELETE",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateEndpointConnections/{privateEndpointConnectionName}",
          "phase": "delete",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed_with_mismatch",
          "attempts": 1,
          "lastHttpStatus": 202,
          "observedLro": {
            "detected": true,
            "pollCount": 4,
            "pollingHeaderUsed": "azure-asyncoperation",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "PrivateEndpointConnection.tsp:48",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/PrivateEndpointConnection.tsp#L48",
          "discrepancyCount": 1,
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "privateEndpointConnectionName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbx-pe-5c02dd-conn"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "DELETE",
              "status": 202,
              "durationMs": 656,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/privateEndpointConnections/bbx-pe-5c02dd-conn?api-version=2025-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 568,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9wcml2YXRlRW5kcG9pbnRDb25uZWN0aW9ucw.qKa1fDb58t-J8Ua_LylenjXwJMv_GFw-GuuzpHHKkL4?api-version=2025-06-01-preview\u0026t=639305051823216700\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 629,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9wcml2YXRlRW5kcG9pbnRDb25uZWN0aW9ucw.qKa1fDb58t-J8Ua_LylenjXwJMv_GFw-GuuzpHHKkL4?api-version=2025-06-01-preview\u0026t=639305051823216700\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 462,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9wcml2YXRlRW5kcG9pbnRDb25uZWN0aW9ucw.qKa1fDb58t-J8Ua_LylenjXwJMv_GFw-GuuzpHHKkL4?api-version=2025-06-01-preview\u0026t=639305051823216700\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 598,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9wcml2YXRlRW5kcG9pbnRDb25uZWN0aW9ucw.qKa1fDb58t-J8Ua_LylenjXwJMv_GFw-GuuzpHHKkL4?api-version=2025-06-01-preview\u0026t=639305051823216700\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            }
          ],
          "examples": [
            {
              "name": "PrivateEndpointConnections_Delete",
              "content": {
                "title": "PrivateEndpointConnections_Delete",
                "operationId": "PrivateEndpointConnections_Delete",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "privateEndpointConnectionName": "bbx-pe-5c02dd-conn"
                },
                "responses": {
                  "202": {
                    "headers": {
                      "location": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationResults/Y29uZmlndXJhdGlvblN0b3Jlcy9wcml2YXRlRW5kcG9pbnRDb25uZWN0aW9ucw.qKa1fDb58t-J8Ua_LylenjXwJMv_GFw-GuuzpHHKkL4?api-version=2025-06-01-preview\u0026t=639305051823372913\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e",
                      "retry-after": "10",
                      "Azure-AsyncOperation": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9wcml2YXRlRW5kcG9pbnRDb25uZWN0aW9ucw.qKa1fDb58t-J8Ua_LylenjXwJMv_GFw-GuuzpHHKkL4?api-version=2025-06-01-preview\u0026t=639305051823216700\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
                    },
                    "body": {
                      "type": "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections",
                      "properties": {
                        "provisioningState": "Deleting",
                        "privateEndpoint": null,
                        "privateLinkServiceConnectionState": null
                      },
                      "id": null,
                      "name": "bbx-pe-5c02dd-conn"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "202"
              ],
              "missingDeclaredStatusCodes": [
                "200",
                "204"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [202], missing declared 2xx status code(s) [200, 204] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "Replicas_Delete",
          "method": "DELETE",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/replicas/{replicaName}",
          "phase": "delete",
          "resourceType": "Microsoft.AppConfiguration/configurationStores/replicas",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 202,
          "observedLro": {
            "detected": true,
            "pollCount": 1,
            "pollingHeaderUsed": "azure-asyncoperation",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "Replica.tsp:51",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Replica.tsp#L51",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            },
            {
              "name": "replicaName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "repeastus"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "DELETE",
              "status": 202,
              "durationMs": 634,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979/replicas/repeastus?api-version=2025-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 617,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9yZXBsaWNhcw.hJqgNgdS658s9xwSFIt-5tl_g3yr-rzbCUcB7LgNw7k?api-version=2025-06-01-preview\u0026t=639305052959532262\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            }
          ],
          "examples": [
            {
              "name": "Replicas_Delete",
              "content": {
                "title": "Replicas_Delete",
                "operationId": "Replicas_Delete",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979",
                  "replicaName": "repeastus"
                },
                "responses": {
                  "202": {
                    "headers": {
                      "azure-asyncoperation": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcy9yZXBsaWNhcw.hJqgNgdS658s9xwSFIt-5tl_g3yr-rzbCUcB7LgNw7k?api-version=2025-06-01-preview\u0026t=639305052959532262\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e",
                      "retry-after": "10",
                      "Location": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationResults/Y29uZmlndXJhdGlvblN0b3Jlcy9yZXBsaWNhcw.hJqgNgdS658s9xwSFIt-5tl_g3yr-rzbCUcB7LgNw7k?api-version=2025-06-01-preview\u0026t=639305052959532262\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "202"
              ],
              "missingDeclaredStatusCodes": [
                "200",
                "204"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [202], missing declared 2xx status code(s) [200, 204] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "ConfigurationStores_Delete",
          "method": "DELETE",
          "pathTemplate": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}",
          "phase": "delete",
          "resourceType": "Microsoft.AppConfiguration/configurationStores",
          "scope": "resourceGroup",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 202,
          "observedLro": {
            "detected": true,
            "pollCount": 1,
            "pollingHeaderUsed": "azure-asyncoperation",
            "terminalProvisioningState": "Succeeded"
          },
          "sourceLabel": "ConfigurationStore.tsp:79",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/ConfigurationStore.tsp#L79",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "DELETE",
              "status": 202,
              "durationMs": 543,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979?api-version=2025-06-01-preview"
            },
            {
              "step": "poll",
              "method": "GET",
              "status": 200,
              "durationMs": 480,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcw.OIpzPtQQfDyZucQqBklsx7MOUoRNMeAjN1L5BL7A02g?api-version=2025-06-01-preview\u0026t=639305053718778050\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_Delete",
              "content": {
                "title": "ConfigurationStores_Delete",
                "operationId": "ConfigurationStores_Delete",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "resourceGroupName": "contosoResourceGroup",
                  "configStoreName": "bbxappcfg809979"
                },
                "responses": {
                  "202": {
                    "headers": {
                      "azure-asyncoperation": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationsStatus/Y29uZmlndXJhdGlvblN0b3Jlcw.OIpzPtQQfDyZucQqBklsx7MOUoRNMeAjN1L5BL7A02g?api-version=2025-06-01-preview\u0026t=639305053718778050\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e",
                      "location": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/operationResults/Y29uZmlndXJhdGlvblN0b3Jlcw.OIpzPtQQfDyZucQqBklsx7MOUoRNMeAjN1L5BL7A02g?api-version=2025-06-01-preview\u0026t=639305053718778050\u0026c=\u003credacted\u003e\u0026s=\u003credacted\u003e\u0026h=\u003credacted\u003e",
                      "retry-after": "10"
                    }
                  }
                }
              },
              "observedStatusCodes": [
                "202"
              ],
              "missingDeclaredStatusCodes": [
                "200",
                "204"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [202], missing declared 2xx status code(s) [200, 204] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        },
        {
          "operationId": "ConfigurationStores_GetDeleted",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.AppConfiguration/locations/{location}/deletedConfigurationStores/{configStoreName}",
          "phase": "deleted-resource",
          "resourceType": "Microsoft.AppConfiguration/deletedConfigurationStores",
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
          "sourceLabel": "DeletedConfigurationStore.tsp:33",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/DeletedConfigurationStore.tsp#L33",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "GET",
              "status": 200,
              "durationMs": 594,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/deletedConfigurationStores/bbxappcfg809979?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_GetDeleted",
              "content": {
                "title": "ConfigurationStores_GetDeleted",
                "operationId": "ConfigurationStores_GetDeleted",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "location": "eastus2",
                  "configStoreName": "bbxappcfg809979"
                },
                "responses": {
                  "200": {
                    "body": {
                      "id": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/deletedConfigurationStores/bbxappcfg809979",
                      "name": "bbxappcfg809979",
                      "type": "Microsoft.AppConfiguration/deletedConfigurationStores",
                      "properties": {
                        "configurationStoreId": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979",
                        "location": "eastus2",
                        "deletionDate": "2026-11-17T17:42:53+08:00",
                        "scheduledPurgeDate": "2026-11-18T17:42:53+08:00",
                        "tags": {
                          "updated": "true",
                          "env": "blackbox-pilot"
                        },
                        "purgeProtectionEnabled": false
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
          "operationId": "ConfigurationStores_ListDeleted",
          "method": "GET",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.AppConfiguration/deletedConfigurationStores",
          "phase": "deleted-resource",
          "resourceType": "Microsoft.AppConfiguration/deletedConfigurationStores",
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
          "sourceLabel": "routes.tsp:34",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/routes.tsp#L34",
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
              "sampleValue": "2025-06-01-preview"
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
              "durationMs": 1518,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/deletedConfigurationStores?api-version=2025-06-01-preview"
            },
            {
              "step": "next-page",
              "method": "GET",
              "status": 200,
              "durationMs": 471,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/deletedConfigurationStores?api-version=2025-06-01-preview\u0026%24skiptoken=3ZDBToQwFEX%2fpTGuprR0UKYkE0OMO9k4445NgUenQdrmteBEwr%2bLk7jwF9ye3HuTcxdi4RpfjR0CKRbyUp7O7ydBCnKJ0YeCsVFZpWEEGxP1NSEkrRtZmJrQovHROBtYKlSegcyo3HNBM74XVKaHjgKked70fZO1OfPoZtMBBlaZFl1wfUxK75%2bd7Y2eUP1MsQ4%2bIEL3B56iQwhPyhs6b%2fUtdhRcPFD%2bSHlKPcJs4PP%2bLgzGn90A9tg0V%2bV92%2bsDlzKXZN0RhWOpNYJW2%2fottRmWbxXZ3fQrhQPghpb694GaFPX%2f%2baAmK1m%2fAQ%3d%3d"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_ListDeleted",
              "content": {
                "title": "ConfigurationStores_ListDeleted",
                "operationId": "ConfigurationStores_ListDeleted",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000"
                },
                "responses": {
                  "200": {
                    "body": {
                      "value": [
                        {
                          "id": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/deletedConfigurationStores/bbxappcfg809979",
                          "name": "bbxappcfg809979",
                          "type": "Microsoft.AppConfiguration/deletedConfigurationStores",
                          "properties": {
                            "configurationStoreId": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/contosoResourceGroup/providers/Microsoft.AppConfiguration/configurationStores/bbxappcfg809979",
                            "location": "eastus2",
                            "deletionDate": "2026-11-17T17:42:53+08:00",
                            "scheduledPurgeDate": "2026-11-18T17:42:53+08:00",
                            "tags": {
                              "updated": "true",
                              "env": "blackbox-pilot"
                            },
                            "purgeProtectionEnabled": false
                          }
                        }
                      ],
                      "nextLink": "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/deletedConfigurationStores?api-version=2025-06-01-preview\u0026%24skiptoken=3ZDBToQwFEX%2fpTGuprR0UKYkE0OMO9k4445NgUenQdrmteBEwr%2bLk7jwF9ye3HuTcxdi4RpfjR0CKRbyUp7O7ydBCnKJ0YeCsVFZpWEEGxP1NSEkrRtZmJrQovHROBtYKlSegcyo3HNBM74XVKaHjgKked70fZO1OfPoZtMBBlaZFl1wfUxK75%2bd7Y2eUP1MsQ4%2bIEL3B56iQwhPyhs6b%2fUtdhRcPFD%2bSHlKPcJs4PP%2bLgzGn90A9tg0V%2bV92%2bsDlzKXZN0RhWOpNYJW2%2fottRmWbxXZ3fQrhQPghpb694GaFPX%2f%2baAmK1m%2fAQ%3d%3d"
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
          "operationId": "ConfigurationStores_PurgeDeleted",
          "method": "POST",
          "pathTemplate": "/subscriptions/{subscriptionId}/providers/Microsoft.AppConfiguration/locations/{location}/deletedConfigurationStores/{configStoreName}/purge",
          "phase": "deleted-resource",
          "resourceType": "Microsoft.AppConfiguration/deletedConfigurationStores",
          "scope": "subscription",
          "isLroDeclared": true,
          "isPageable": false,
          "status": "passed",
          "attempts": 1,
          "lastHttpStatus": 200,
          "observedLro": {
            "detected": false,
            "pollCount": 0
          },
          "sourceLabel": "DeletedConfigurationStore.tsp:44",
          "githubSourceUrl": "https://github.com/Azure/azure-rest-api-specs/blob/main/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/DeletedConfigurationStore.tsp#L44",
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
              "sampleValue": "2025-06-01-preview"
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
              "name": "configStoreName",
              "in": "path",
              "required": true,
              "type": "string",
              "secret": false,
              "exercised": true,
              "sampleValue": "bbxappcfg809979"
            }
          ],
          "wireSteps": [
            {
              "step": "initial",
              "method": "POST",
              "status": 200,
              "durationMs": 556,
              "sanitizedUrl": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.AppConfiguration/locations/eastus2/deletedConfigurationStores/bbxappcfg809979/purge?api-version=2025-06-01-preview"
            }
          ],
          "examples": [
            {
              "name": "ConfigurationStores_PurgeDeleted",
              "content": {
                "title": "ConfigurationStores_PurgeDeleted",
                "operationId": "ConfigurationStores_PurgeDeleted",
                "parameters": {
                  "api-version": "2025-06-01-preview",
                  "subscriptionId": "00000000-0000-0000-0000-000000000000",
                  "location": "eastus2",
                  "configStoreName": "bbxappcfg809979"
                },
                "responses": {
                  "200": {}
                }
              },
              "observedStatusCodes": [
                "200"
              ],
              "missingDeclaredStatusCodes": [
                "202",
                "204"
              ],
              "oavComplete": false,
              "oavIssues": [
                "Live wire observed [200], missing declared 2xx status code(s) [202, 204] required by OAV111 (RESPONSE_STATUS_CODE_NOT_IN_EXAMPLE)."
              ]
            }
          ]
        }
      ]
    }
  ]
};
