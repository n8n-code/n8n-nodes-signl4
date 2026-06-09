import type { INodeProperties } from 'n8n-workflow';

export const prepaidDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					]
				}
			},
			"options": [
				{
					"name": "GET Prepaid Balance",
					"value": "GET Prepaid Balance",
					"action": "Get your subscription's current prepaid balance.",
					"description": "Get your subscription's current prepaid balance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prepaid/balance"
						}
					}
				},
				{
					"name": "GET Prepaid Settings",
					"value": "GET Prepaid Settings",
					"action": "Get your subscription's current prepaid settings.",
					"description": "Get your subscription's current prepaid settings.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prepaid/settings"
						}
					}
				},
				{
					"name": "PUT Prepaid Settings",
					"value": "PUT Prepaid Settings",
					"action": "Update your subscription's current prepaid settings.",
					"description": "Update your subscription's current prepaid settings.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prepaid/settings"
						}
					}
				},
				{
					"name": "GET Prepaid Transactions",
					"value": "GET Prepaid Transactions",
					"action": "Get your subscription's prepaid transactions.",
					"description": "Get your subscription's prepaid transactions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prepaid/transactions"
						}
					}
				},
				{
					"name": "GET Subscriptions Prepaid Balance",
					"value": "GET Subscriptions Prepaid Balance",
					"action": "Get a subscription's current prepaid balance.",
					"description": "Get a subscription's current prepaid balance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/prepaidBalance"
						}
					}
				},
				{
					"name": "GET Subscriptions Prepaid Settings",
					"value": "GET Subscriptions Prepaid Settings",
					"action": "Get a subscription's current prepaid settings.",
					"description": "Get a subscription's current prepaid settings.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/prepaidSettings"
						}
					}
				},
				{
					"name": "PUT Subscriptions Prepaid Settings",
					"value": "PUT Subscriptions Prepaid Settings",
					"action": "Update a subscription's current prepaid settings.",
					"description": "Update a subscription's current prepaid settings.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/prepaidSettings"
						}
					}
				},
				{
					"name": "GET Subscriptions Prepaid Transactions",
					"value": "GET Subscriptions Prepaid Transactions",
					"action": "Get a subscription's prepaid transactions.",
					"description": "Get a subscription's prepaid transactions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/prepaidTransactions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /prepaid/balance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"GET Prepaid Balance"
					]
				}
			}
		},
		{
			"displayName": "GET /prepaid/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"GET Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /prepaid/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"PUT Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "Top Up Amount",
			"name": "topUpAmount",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "topUpAmount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"PUT Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "Top Up Enabled",
			"name": "topUpEnabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "topUpEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"PUT Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "Top Up Limit",
			"name": "topUpLimit",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "topUpLimit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"PUT Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /prepaid/transactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"GET Prepaid Transactions"
					]
				}
			}
		},
		{
			"displayName": "GET /subscriptions/{subscriptionId}/prepaidBalance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"GET Subscriptions Prepaid Balance"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"GET Subscriptions Prepaid Balance"
					]
				}
			}
		},
		{
			"displayName": "GET /subscriptions/{subscriptionId}/prepaidSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"GET Subscriptions Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"GET Subscriptions Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /subscriptions/{subscriptionId}/prepaidSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"PUT Subscriptions Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "ID of the subscription",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"PUT Subscriptions Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "Top Up Amount",
			"name": "topUpAmount",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "topUpAmount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"PUT Subscriptions Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "Top Up Enabled",
			"name": "topUpEnabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "topUpEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"PUT Subscriptions Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "Top Up Limit",
			"name": "topUpLimit",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "topUpLimit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"PUT Subscriptions Prepaid Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /subscriptions/{subscriptionId}/prepaidTransactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"GET Subscriptions Prepaid Transactions"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "ID of the subscription to get transactions for",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Prepaid"
					],
					"operation": [
						"GET Subscriptions Prepaid Transactions"
					]
				}
			}
		},
];
