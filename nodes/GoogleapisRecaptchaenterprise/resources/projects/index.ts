import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Recaptchaenterprise Projects Keys Retrieve Legacy Secret Key",
					"value": "Recaptchaenterprise Projects Keys Retrieve Legacy Secret Key",
					"action": "Recaptchaenterprise Projects Keys Retrieve Legacy Secret Key",
					"description": "Returns the secret key related to the specified public key. You must use the legacy secret key only in a 3rd party integration with legacy reCAPTCHA.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"key\"]}}:retrieveLegacySecretKey"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Keys Delete",
					"value": "Recaptchaenterprise Projects Keys Delete",
					"action": "Recaptchaenterprise Projects Keys Delete",
					"description": "Deletes the specified key.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Keys Get Metrics",
					"value": "Recaptchaenterprise Projects Keys Get Metrics",
					"action": "Recaptchaenterprise Projects Keys Get Metrics",
					"description": "Get some aggregated metrics for a Key. This data can be used to build dashboards.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Keys Patch",
					"value": "Recaptchaenterprise Projects Keys Patch",
					"action": "Recaptchaenterprise Projects Keys Patch",
					"description": "Updates the specified key.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Assessments Annotate",
					"value": "Recaptchaenterprise Projects Assessments Annotate",
					"action": "Recaptchaenterprise Projects Assessments Annotate",
					"description": "Annotates a previously created Assessment to provide additional information on whether the event turned out to be authentic or fraudulent.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:annotate"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Keys Migrate",
					"value": "Recaptchaenterprise Projects Keys Migrate",
					"action": "Recaptchaenterprise Projects Keys Migrate",
					"description": "Migrates an existing key from reCAPTCHA to reCAPTCHA Enterprise. Once a key is migrated, it can be used from either product. SiteVerify requests are billed as CreateAssessment calls. You must be authenticated as one of the current owners of the reCAPTCHA Site Key, and your user must have the reCAPTCHA Enterprise Admin IAM role in the destination project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:migrate"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Assessments Create",
					"value": "Recaptchaenterprise Projects Assessments Create",
					"action": "Recaptchaenterprise Projects Assessments Create",
					"description": "Creates an Assessment of the likelihood an event is legitimate.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/assessments"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Firewallpolicies List",
					"value": "Recaptchaenterprise Projects Firewallpolicies List",
					"action": "Recaptchaenterprise Projects Firewallpolicies List",
					"description": "Returns the list of all firewall policies that belong to a project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/firewallpolicies"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Firewallpolicies Create",
					"value": "Recaptchaenterprise Projects Firewallpolicies Create",
					"action": "Recaptchaenterprise Projects Firewallpolicies Create",
					"description": "Creates a new FirewallPolicy, specifying conditions at which reCAPTCHA Enterprise actions can be executed. A project may have a maximum of 1000 policies.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/firewallpolicies"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Keys List",
					"value": "Recaptchaenterprise Projects Keys List",
					"action": "Recaptchaenterprise Projects Keys List",
					"description": "Returns the list of all keys that belong to a project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/keys"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Keys Create",
					"value": "Recaptchaenterprise Projects Keys Create",
					"action": "Recaptchaenterprise Projects Keys Create",
					"description": "Creates a new reCAPTCHA Enterprise key.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/keys"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Relatedaccountgroups Memberships List",
					"value": "Recaptchaenterprise Projects Relatedaccountgroups Memberships List",
					"action": "Recaptchaenterprise Projects Relatedaccountgroups Memberships List",
					"description": "Get memberships in a group of related accounts.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/memberships"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Relatedaccountgroups List",
					"value": "Recaptchaenterprise Projects Relatedaccountgroups List",
					"action": "Recaptchaenterprise Projects Relatedaccountgroups List",
					"description": "List groups of related accounts.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/relatedaccountgroups"
						}
					}
				},
				{
					"name": "Recaptchaenterprise Projects Relatedaccountgroupmemberships Search",
					"value": "Recaptchaenterprise Projects Relatedaccountgroupmemberships Search",
					"action": "Recaptchaenterprise Projects Relatedaccountgroupmemberships Search",
					"description": "Search group memberships related to a given account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"project\"]}}/relatedaccountgroupmemberships:search"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/{key}:retrieveLegacySecretKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Retrieve Legacy Secret Key"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"required": true,
			"description": "Required. The public key name linked to the requested secret key in the format \"projects/{project}/keys/{key}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Retrieve Legacy Secret Key"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The name of the key to be deleted, in the format \"projects/{project}/keys/{key}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Get Metrics"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The name of the requested metrics, in the format \"projects/{project}/keys/{key}/metrics\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Get Metrics"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The resource name for the Key in the format \"projects/{project}/keys/{key}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Optional. The mask to control which fields of the key get updated. If the mask is not present, all fields will be updated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Android Settings",
			"name": "androidSettings",
			"type": "json",
			"default": "{\n  \"allowedPackageNames\": [\n    null\n  ]\n}",
			"description": "Settings specific to keys that can be used by Android apps.",
			"routing": {
				"send": {
					"property": "androidSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The timestamp corresponding to the creation of this key.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "Human-readable display name of this key. Modifiable by user.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Ios Settings",
			"name": "iosSettings",
			"type": "json",
			"default": "{\n  \"allowedBundleIds\": [\n    null\n  ]\n}",
			"description": "Settings specific to keys that can be used by iOS apps.",
			"routing": {
				"send": {
					"property": "iosSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "See Creating and managing labels.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The resource name for the Key in the format \"projects/{project}/keys/{key}\".",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Testing Options",
			"name": "testingOptions",
			"type": "json",
			"default": "{}",
			"description": "Options for user acceptance testing.",
			"routing": {
				"send": {
					"property": "testingOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Waf Settings",
			"name": "wafSettings",
			"type": "json",
			"default": "{}",
			"description": "Settings specific to keys that can be used for WAF (Web Application Firewall).",
			"routing": {
				"send": {
					"property": "wafSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Web Settings",
			"name": "webSettings",
			"type": "json",
			"default": "{\n  \"allowedDomains\": [\n    null\n  ]\n}",
			"description": "Settings specific to keys that can be used by websites.",
			"routing": {
				"send": {
					"property": "webSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:annotate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Annotate"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the Assessment, in the format \"projects/{project}/assessments/{assessment}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Annotate"
					]
				}
			}
		},
		{
			"displayName": "Annotation",
			"name": "annotation",
			"type": "options",
			"default": "ANNOTATION_UNSPECIFIED",
			"description": "Optional. The annotation that will be assigned to the Event. This field can be left empty to provide reasons that apply to an event without concluding whether the event is legitimate or fraudulent.",
			"options": [
				{
					"name": "ANNOTATION UNSPECIFIED",
					"value": "ANNOTATION_UNSPECIFIED"
				},
				{
					"name": "LEGITIMATE",
					"value": "LEGITIMATE"
				},
				{
					"name": "FRAUDULENT",
					"value": "FRAUDULENT"
				},
				{
					"name": "PASSWORD CORRECT",
					"value": "PASSWORD_CORRECT"
				},
				{
					"name": "PASSWORD INCORRECT",
					"value": "PASSWORD_INCORRECT"
				}
			],
			"routing": {
				"send": {
					"property": "annotation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Annotate"
					]
				}
			}
		},
		{
			"displayName": "Hashed Account ID",
			"name": "hashedAccountId",
			"type": "string",
			"default": "",
			"description": "Optional. Unique stable hashed user identifier to apply to the assessment. This is an alternative to setting the hashed_account_id in CreateAssessment, for example when the account identifier is not yet known in the initial request. It is recommended that the identifier is hashed using hmac-sha256 with stable secret.",
			"routing": {
				"send": {
					"property": "hashedAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Annotate"
					]
				}
			}
		},
		{
			"displayName": "Reasons",
			"name": "reasons",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. Optional reasons for the annotation that will be assigned to the Event.",
			"routing": {
				"send": {
					"property": "reasons",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Annotate"
					]
				}
			}
		},
		{
			"displayName": "Transaction Event",
			"name": "transactionEvent",
			"type": "json",
			"default": "{}",
			"description": "Describes an event in the lifecycle of a payment transaction.",
			"routing": {
				"send": {
					"property": "transactionEvent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Annotate"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:migrate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Migrate"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The name of the key to be migrated, in the format \"projects/{project}/keys/{key}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Migrate"
					]
				}
			}
		},
		{
			"displayName": "Skip Billing Check",
			"name": "skipBillingCheck",
			"type": "boolean",
			"default": true,
			"description": "Optional. If true, skips the billing check. A reCAPTCHA Enterprise key or migrated key behaves differently than a reCAPTCHA (non-Enterprise version) key when you reach a quota limit (see https://cloud.google.com/recaptcha-enterprise/quotas#quota_limit). To avoid any disruption of your usage, we check that a billing account is present. If your usage of reCAPTCHA is under the free quota, you can safely skip the billing check and proceed with the migration. See https://cloud.google.com/recaptcha-enterprise/docs/billing-information.",
			"routing": {
				"send": {
					"property": "skipBillingCheck",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Migrate"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/assessments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project in which the assessment will be created, in the format \"projects/{project}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Account Defender Assessment",
			"name": "accountDefenderAssessment",
			"type": "json",
			"default": "{\n  \"labels\": [\n    null\n  ]\n}",
			"description": "Account defender risk assessment.",
			"routing": {
				"send": {
					"property": "accountDefenderAssessment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Account Verification",
			"name": "accountVerification",
			"type": "json",
			"default": "{\n  \"endpoints\": [\n    {}\n  ]\n}",
			"description": "Information about account verification, used for identity verification.",
			"routing": {
				"send": {
					"property": "accountVerification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Event",
			"name": "event",
			"type": "json",
			"default": "{\n  \"headers\": [\n    null\n  ],\n  \"transactionData\": {\n    \"billingAddress\": {\n      \"address\": [\n        null\n      ]\n    },\n    \"gatewayInfo\": {},\n    \"items\": [\n      {}\n    ],\n    \"merchants\": [\n      {}\n    ],\n    \"shippingAddress\": {},\n    \"user\": {}\n  }\n}",
			"description": "The event being assessed.",
			"routing": {
				"send": {
					"property": "event",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Firewall Policy Assessment",
			"name": "firewallPolicyAssessment",
			"type": "json",
			"default": "{\n  \"error\": {\n    \"details\": [\n      null\n    ]\n  },\n  \"firewallPolicy\": {\n    \"actions\": [\n      {\n        \"allow\": {},\n        \"block\": {},\n        \"redirect\": {},\n        \"setHeader\": {},\n        \"substitute\": {}\n      }\n    ]\n  }\n}",
			"description": "Policy config assessment.",
			"routing": {
				"send": {
					"property": "firewallPolicyAssessment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Fraud Prevention Assessment",
			"name": "fraudPreventionAssessment",
			"type": "json",
			"default": "{\n  \"behavioralTrustVerdict\": {},\n  \"cardTestingVerdict\": {},\n  \"stolenInstrumentVerdict\": {}\n}",
			"description": "Assessment for Fraud Prevention.",
			"routing": {
				"send": {
					"property": "fraudPreventionAssessment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The resource name for the Assessment in the format \"projects/{project}/assessments/{assessment}\".",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Private Password Leak Verification",
			"name": "privatePasswordLeakVerification",
			"type": "json",
			"default": "{\n  \"encryptedLeakMatchPrefixes\": [\n    null\n  ]\n}",
			"description": "Private password leak verification info.",
			"routing": {
				"send": {
					"property": "privatePasswordLeakVerification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Risk Analysis",
			"name": "riskAnalysis",
			"type": "json",
			"default": "{\n  \"extendedVerdictReasons\": [\n    null\n  ],\n  \"reasons\": [\n    null\n  ]\n}",
			"description": "Risk analysis result for an event.",
			"routing": {
				"send": {
					"property": "riskAnalysis",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "Token Properties",
			"name": "tokenProperties",
			"type": "json",
			"default": "{}",
			"description": "Properties of the provided event token.",
			"routing": {
				"send": {
					"property": "tokenProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/firewallpolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project to list the policies for, in the format \"projects/{project}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of policies to return. Default is 10. Max limit is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. The next_page_token value returned from a previous. ListFirewallPoliciesRequest, if any.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/firewallpolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project this policy will apply to, in the format \"projects/{project}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies Create"
					]
				}
			}
		},
		{
			"displayName": "Actions",
			"name": "actions",
			"type": "json",
			"default": "[\n  {\n    \"allow\": {},\n    \"block\": {},\n    \"redirect\": {},\n    \"setHeader\": {},\n    \"substitute\": {}\n  }\n]",
			"description": "The actions that the caller should take regarding user access. There should be at most one terminal action. A terminal action is any action that forces a response, such as AllowAction, BlockAction or SubstituteAction. Zero or more non-terminal actions such as SetHeader might be specified. A single policy can contain up to 16 actions.",
			"routing": {
				"send": {
					"property": "actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies Create"
					]
				}
			}
		},
		{
			"displayName": "Condition",
			"name": "condition",
			"type": "string",
			"default": "",
			"description": "A CEL (Common Expression Language) conditional expression that specifies if this policy applies to an incoming user request. If this condition evaluates to true and the requested path matched the path pattern, the associated actions should be executed by the caller. The condition string is checked for CEL syntax correctness on creation. For more information, see the [CEL spec](https://github.com/google/cel-spec) and its [language definition](https://github.com/google/cel-spec/blob/master/doc/langdef.md). A condition has a max length of 500 characters.",
			"routing": {
				"send": {
					"property": "condition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description of what this policy aims to achieve, for convenience purposes. The description can at most include 256 UTF-8 characters.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The resource name for the FirewallPolicy in the format \"projects/{project}/firewallpolicies/{firewallpolicy}\".",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies Create"
					]
				}
			}
		},
		{
			"displayName": "Path",
			"name": "path",
			"type": "string",
			"default": "",
			"description": "The path for which this policy applies, specified as a glob pattern. For more information on glob, see the [manual page](https://man7.org/linux/man-pages/man7/glob.7.html). A path has a max length of 200 characters.",
			"routing": {
				"send": {
					"property": "path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Firewallpolicies Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/keys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project that contains the keys that will be listed, in the format \"projects/{project}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of keys to return. Default is 10. Max limit is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. The next_page_token value returned from a previous. ListKeysRequest, if any.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/keys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project in which the key will be created, in the format \"projects/{project}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Android Settings",
			"name": "androidSettings",
			"type": "json",
			"default": "{\n  \"allowedPackageNames\": [\n    null\n  ]\n}",
			"description": "Settings specific to keys that can be used by Android apps.",
			"routing": {
				"send": {
					"property": "androidSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The timestamp corresponding to the creation of this key.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "Human-readable display name of this key. Modifiable by user.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Ios Settings",
			"name": "iosSettings",
			"type": "json",
			"default": "{\n  \"allowedBundleIds\": [\n    null\n  ]\n}",
			"description": "Settings specific to keys that can be used by iOS apps.",
			"routing": {
				"send": {
					"property": "iosSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "See Creating and managing labels.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The resource name for the Key in the format \"projects/{project}/keys/{key}\".",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Testing Options",
			"name": "testingOptions",
			"type": "json",
			"default": "{}",
			"description": "Options for user acceptance testing.",
			"routing": {
				"send": {
					"property": "testingOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Waf Settings",
			"name": "wafSettings",
			"type": "json",
			"default": "{}",
			"description": "Settings specific to keys that can be used for WAF (Web Application Firewall).",
			"routing": {
				"send": {
					"property": "wafSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Web Settings",
			"name": "webSettings",
			"type": "json",
			"default": "{\n  \"allowedDomains\": [\n    null\n  ]\n}",
			"description": "Settings specific to keys that can be used by websites.",
			"routing": {
				"send": {
					"property": "webSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Keys Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/memberships",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroups Memberships List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name for the related account group in the format `projects/{project}/relatedaccountgroups/{relatedaccountgroup}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroups Memberships List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of accounts to return. The service might return fewer than this value. If unspecified, at most 50 accounts are returned. The maximum value is 1000; values above 1000 are coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroups Memberships List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. A page token, received from a previous `ListRelatedAccountGroupMemberships` call. When paginating, all other parameters provided to `ListRelatedAccountGroupMemberships` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroups Memberships List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/relatedaccountgroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroups List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project to list related account groups from, in the format \"projects/{project}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroups List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of groups to return. The service might return fewer than this value. If unspecified, at most 50 groups are returned. The maximum value is 1000; values above 1000 are coerced to 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroups List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. A page token, received from a previous `ListRelatedAccountGroups` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListRelatedAccountGroups` must match the call that provided the page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroups List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{project}/relatedaccountgroupmemberships:search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroupmemberships Search"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Required. The name of the project to search related account group memberships from. Specify the project name in the following format: \"projects/{project}\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroupmemberships Search"
					]
				}
			}
		},
		{
			"displayName": "Hashed Account ID",
			"name": "hashedAccountId",
			"type": "string",
			"default": "",
			"description": "Optional. The unique stable hashed user identifier we should search connections to. The identifier should correspond to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.",
			"routing": {
				"send": {
					"property": "hashedAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroupmemberships Search"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"type": "number",
			"default": 0,
			"description": "Optional. The maximum number of groups to return. The service might return fewer than this value. If unspecified, at most 50 groups are returned. The maximum value is 1000; values above 1000 are coerced to 1000.",
			"routing": {
				"send": {
					"property": "pageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroupmemberships Search"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "Optional. A page token, received from a previous `SearchRelatedAccountGroupMemberships` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchRelatedAccountGroupMemberships` must match the call that provided the page token.",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recaptchaenterprise Projects Relatedaccountgroupmemberships Search"
					]
				}
			}
		},
];
