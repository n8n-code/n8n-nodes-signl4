import type { INodeProperties } from 'n8n-workflow';

export const webhooksDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					]
				}
			},
			"options": [
				{
					"name": "GET Webhooks",
					"value": "GET Webhooks",
					"action": "Get Webhooks",
					"description": "Returns a collection of defined outbound webhooks in the system.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webhooks"
						}
					}
				},
				{
					"name": "POST Webhooks",
					"value": "POST Webhooks",
					"action": "Create Webhook",
					"description": "Creates a new outbound webhook that will be notified when certain events occur.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/webhooks"
						}
					}
				},
				{
					"name": "DELETE Webhooks",
					"value": "DELETE Webhooks",
					"action": "Delete Webhook by Id",
					"description": "Deletes the specified webhook so that it will no longer be notified.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/webhooks/{{$parameter[\"webhookId\"]}}"
						}
					}
				},
				{
					"name": "Get Webhook By ID",
					"value": "Get Webhook By ID",
					"action": "Get Webhook by Id",
					"description": "Returns information of the webhook specified by the passed id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webhooks/{{$parameter[\"webhookId\"]}}"
						}
					}
				},
				{
					"name": "PUT Webhooks",
					"value": "PUT Webhooks",
					"action": "Update Webhook by Id",
					"description": "Updates the specified webhook.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/webhooks/{{$parameter[\"webhookId\"]}}"
						}
					}
				},
				{
					"name": "POST Webhooks Disable",
					"value": "POST Webhooks Disable",
					"action": "Ability to enable a webHook.",
					"description": "Ability to enable a webHook.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/webhooks/{{$parameter[\"webhookId\"]}}/disable"
						}
					}
				},
				{
					"name": "POST Webhooks Enable",
					"value": "POST Webhooks Enable",
					"action": "Ability to disable a webHook.",
					"description": "Ability to disable a webHook.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/webhooks/{{$parameter[\"webhookId\"]}}/enable"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"GET Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "teamId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"GET Webhooks"
					]
				}
			}
		},
		{
			"displayName": "POST /webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"POST Webhooks"
					]
				}
			}
		},
		{
			"displayName": "External Address",
			"name": "externalAddress",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "externalAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"POST Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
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
						"Webhooks"
					],
					"operation": [
						"POST Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "teamId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"POST Webhooks"
					]
				}
			}
		},
		{
			"displayName": "DELETE /webhooks/{webhookId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"DELETE Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": "Id of the outbound webhook that will be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"DELETE Webhooks"
					]
				}
			}
		},
		{
			"displayName": "GET /webhooks/{webhookId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook By ID"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": "Id of the outbound webhook to be retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook By ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /webhooks/{webhookId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"PUT Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": "Id of the outbound webhook to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"PUT Webhooks"
					]
				}
			}
		},
		{
			"displayName": "External Address",
			"name": "externalAddress",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "externalAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"PUT Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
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
						"Webhooks"
					],
					"operation": [
						"PUT Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "teamId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"PUT Webhooks"
					]
				}
			}
		},
		{
			"displayName": "POST /webhooks/{webhookId}/disable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"POST Webhooks Disable"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": "Webhook ID for webhook which should be disabled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"POST Webhooks Disable"
					]
				}
			}
		},
		{
			"displayName": "POST /webhooks/{webhookId}/enable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"POST Webhooks Enable"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": "Webhook ID for webhook which should be enabled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"POST Webhooks Enable"
					]
				}
			}
		},
];
