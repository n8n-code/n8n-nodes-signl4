import type { INodeProperties } from 'n8n-workflow';

export const subscriptionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					]
				}
			},
			"options": [
				{
					"name": "GET Subscriptions",
					"value": "GET Subscriptions",
					"action": "Get infos of all available/managed subscriptions.",
					"description": "Get infos of all available/managed subscriptions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions"
						}
					}
				},
				{
					"name": "GET Subscriptions Channel Prices",
					"value": "GET Subscriptions Channel Prices",
					"action": "Returns the subscription's channel price information.",
					"description": "Returns the subscription's channel price information.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/channelPrices"
						}
					}
				},
				{
					"name": "GET Subscriptions Features",
					"value": "GET Subscriptions Features",
					"action": "Returns the features of a specified subscription.",
					"description": "Returns the features of a specified subscription.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/features"
						}
					}
				},
				{
					"name": "PUT Subscriptions Profile",
					"value": "PUT Subscriptions Profile",
					"action": "Updates a subscriptions profile.",
					"description": "Updates a subscriptions profile.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/profile"
						}
					}
				},
				{
					"name": "GET Subscriptions User Licenses",
					"value": "GET Subscriptions User Licenses",
					"action": "Gets a subscription's user licenses.",
					"description": "Gets a subscription's user licenses.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/userLicenses"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"GET Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "GET /subscriptions/{subscriptionId}/channelPrices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"GET Subscriptions Channel Prices"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "Id of the subscription that needs to be retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"GET Subscriptions Channel Prices"
					]
				}
			}
		},
		{
			"displayName": "GET /subscriptions/{subscriptionId}/features",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"GET Subscriptions Features"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "Id of the subscription from which the features need to be retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"GET Subscriptions Features"
					]
				}
			}
		},
		{
			"displayName": "PUT /subscriptions/{subscriptionId}/profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"PUT Subscriptions Profile"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "ID of the subscription to be updated",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"PUT Subscriptions Profile"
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
						"Subscriptions"
					],
					"operation": [
						"PUT Subscriptions Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /subscriptions/{subscriptionId}/userLicenses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"GET Subscriptions User Licenses"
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
						"Subscriptions"
					],
					"operation": [
						"GET Subscriptions User Licenses"
					]
				}
			}
		},
];
