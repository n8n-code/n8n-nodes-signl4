import type { INodeProperties } from 'n8n-workflow';

export const eventsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					]
				}
			},
			"options": [
				{
					"name": "POST Events Paged",
					"value": "POST Events Paged",
					"action": "Get overview event paged.",
					"description": "Get overview event paged. If there are more results, you also get a continuation token which you can add to the event filter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/events/paged"
						}
					}
				},
				{
					"name": "GET Events Overview",
					"value": "GET Events Overview",
					"action": "Get overview event",
					"description": "Get overview event by id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/events/{{$parameter[\"eventId\"]}}/overview"
						}
					}
				},
				{
					"name": "GET Events Parameters",
					"value": "GET Events Parameters",
					"action": "Get event parameters",
					"description": "Get parameters of an event by id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/events/{{$parameter[\"eventId\"]}}/parameters"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /events/paged",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"POST Events Paged"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Defines the limit of retrieved alert details per request. 1 to 100 are allowed per request.\r\n                 Number of alerts could be less if filtered but at least 1.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"POST Events Paged"
					]
				}
			}
		},
		{
			"displayName": "Continuation Token",
			"name": "continuationToken",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "continuationToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"POST Events Paged"
					]
				}
			}
		},
		{
			"displayName": "Event Status Code",
			"name": "eventStatusCode",
			"type": "options",
			"default": 0,
			"options": [
				{
					"name": "0",
					"value": 0
				},
				{
					"name": "1",
					"value": 1
				},
				{
					"name": "2",
					"value": 2
				},
				{
					"name": "3",
					"value": 3
				},
				{
					"name": "4",
					"value": 4
				},
				{
					"name": "5",
					"value": 5
				},
				{
					"name": "6",
					"value": 6
				},
				{
					"name": "1000",
					"value": 1000
				}
			],
			"routing": {
				"send": {
					"property": "eventStatusCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"POST Events Paged"
					]
				}
			}
		},
		{
			"displayName": "Max Creation Date",
			"name": "maxCreationDate",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "maxCreationDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"POST Events Paged"
					]
				}
			}
		},
		{
			"displayName": "Min Creation Date",
			"name": "minCreationDate",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "minCreationDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"POST Events Paged"
					]
				}
			}
		},
		{
			"displayName": "Modified Since",
			"name": "modifiedSince",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "modifiedSince",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"POST Events Paged"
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
						"Events"
					],
					"operation": [
						"POST Events Paged"
					]
				}
			}
		},
		{
			"displayName": "Text To Search",
			"name": "textToSearch",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "textToSearch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"POST Events Paged"
					]
				}
			}
		},
		{
			"displayName": "GET /events/{eventId}/overview",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"GET Events Overview"
					]
				}
			}
		},
		{
			"displayName": "Event ID",
			"name": "eventId",
			"required": true,
			"description": "Id of event to get.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"GET Events Overview"
					]
				}
			}
		},
		{
			"displayName": "GET /events/{eventId}/parameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"GET Events Parameters"
					]
				}
			}
		},
		{
			"displayName": "Event ID",
			"name": "eventId",
			"required": true,
			"description": "Event Id of the requested Alert.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Events"
					],
					"operation": [
						"GET Events Parameters"
					]
				}
			}
		},
];
