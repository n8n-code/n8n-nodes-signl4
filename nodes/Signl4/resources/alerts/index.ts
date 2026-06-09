import type { INodeProperties } from 'n8n-workflow';

export const alertsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					]
				}
			},
			"options": [
				{
					"name": "POST Alerts",
					"value": "POST Alerts",
					"action": "Trigger Alert",
					"description": "Triggers a new alert for your team. All team members on duty will receive alert notifications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts"
						}
					}
				},
				{
					"name": "POST Alerts Acknowledge All",
					"value": "POST Alerts Acknowledge All",
					"action": "Confirms all visible alerts",
					"description": "This method confirms all unhandled alerts your team currently has by a specific user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/acknowledgeAll"
						}
					}
				},
				{
					"name": "POST Alerts Acknowledge Multiple",
					"value": "POST Alerts Acknowledge Multiple",
					"action": "Acknowlegde multiple alerts",
					"description": "This method confirms all alerts provided.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/acknowledgeMultiple"
						}
					}
				},
				{
					"name": "POST Alerts Close All",
					"value": "POST Alerts Close All",
					"action": "Close all acknowledged alerts.",
					"description": "This method closes all acknowledged alerts your team currently has.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/closeAll"
						}
					}
				},
				{
					"name": "POST Alerts Close Multiple",
					"value": "POST Alerts Close Multiple",
					"action": "Close multiple alerts",
					"description": "This method closes all alerts provided.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/closeMultiple"
						}
					}
				},
				{
					"name": "POST Alerts Paged",
					"value": "POST Alerts Paged",
					"action": "Gets alerts paged",
					"description": "Gets alerts paged",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/paged"
						}
					}
				},
				{
					"name": "GET Alerts Report",
					"value": "GET Alerts Report",
					"action": "Get Alert Report",
					"description": "Returns information about the occurred alert volume in different time periods as well as information about the\r\nresponse behaviour (amount of confirmed and unhandled alerts) of your team members.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alerts/report"
						}
					}
				},
				{
					"name": "POST Alerts Undo Acknowledge Multiple",
					"value": "POST Alerts Undo Acknowledge Multiple",
					"action": "Queue undo of multiple acknowledgments.",
					"description": "This method tries to undo the acknowledgement of multiple alerts via a queue. The operation is handled in the background.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/undoAcknowledgeMultiple"
						}
					}
				},
				{
					"name": "POST Alerts Undo Close Multiple",
					"value": "POST Alerts Undo Close Multiple",
					"action": "Withdraw closure of multiple alerts",
					"description": "This method tries to undo multiple alert closes. The operation is handled in the background.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/undoCloseMultiple"
						}
					}
				},
				{
					"name": "GET Alerts",
					"value": "GET Alerts",
					"action": "Get Alert",
					"description": "Gets an alert by id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}"
						}
					}
				},
				{
					"name": "POST Alerts Acknowledge",
					"value": "POST Alerts Acknowledge",
					"action": "Acknowledge an alert",
					"description": "Acknowledge an alert",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}/acknowledge"
						}
					}
				},
				{
					"name": "POST Alerts Annotate",
					"value": "POST Alerts Annotate",
					"action": "Annotate Alert",
					"description": "Annotates an alert by given Annotation Info.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}/annotate"
						}
					}
				},
				{
					"name": "GET Alerts Annotations",
					"value": "GET Alerts Annotations",
					"action": "Get annotations of an alert",
					"description": "Get annotations of an alert by id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}/annotations"
						}
					}
				},
				{
					"name": "GET Alerts Attachments",
					"value": "GET Alerts Attachments",
					"action": "Get attachments of an alert",
					"description": "Get attachments of an alert by id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}/attachments"
						}
					}
				},
				{
					"name": "POST Alerts Close",
					"value": "POST Alerts Close",
					"action": "Close an alert",
					"description": "Close an alert",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}/close"
						}
					}
				},
				{
					"name": "GET Alerts Notifications",
					"value": "GET Alerts Notifications",
					"action": "Get alert notifications",
					"description": "Get notifications of all users by alert id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}/notifications"
						}
					}
				},
				{
					"name": "GET Alerts Overview",
					"value": "GET Alerts Overview",
					"action": "Get an overview alert.",
					"description": "Get overview alert by id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}/overview"
						}
					}
				},
				{
					"name": "POST Alerts Undo Acknowledge",
					"value": "POST Alerts Undo Acknowledge",
					"action": "Undo the acknowledgement of an alert.",
					"description": "This method tries to undo an alert acknowledgement.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}/undoAcknowledge"
						}
					}
				},
				{
					"name": "POST Alerts Undo Close",
					"value": "POST Alerts Undo Close",
					"action": "Undo the closure of an alert.",
					"description": "This method tries to undo an alert close.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alerts/{{$parameter[\"alertId\"]}}/undoClose"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /alerts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts"
					]
				}
			}
		},
		{
			"displayName": "Attachments",
			"name": "attachments",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "attachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "category",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "externalId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "externalId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts"
					]
				}
			}
		},
		{
			"displayName": "Flags",
			"name": "flags",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "flags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "parameters",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts"
					]
				}
			}
		},
		{
			"displayName": "Severity",
			"name": "severity",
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
				}
			],
			"routing": {
				"send": {
					"property": "severity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts"
					]
				}
			}
		},
		{
			"displayName": "Text",
			"name": "text",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/acknowledgeAll",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge All"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"description": "User ID of the user to be used to acknowledge the alarms.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge All"
					]
				}
			}
		},
		{
			"displayName": "Category Ids",
			"name": "categoryIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "categoryIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge All"
					]
				}
			}
		},
		{
			"displayName": "Max Date",
			"name": "maxDate",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "maxDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge All"
					]
				}
			}
		},
		{
			"displayName": "Min Date",
			"name": "minDate",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "minDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge All"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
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
				}
			],
			"routing": {
				"send": {
					"property": "scope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge All"
					]
				}
			}
		},
		{
			"displayName": "Team Ids",
			"name": "teamIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "teamIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge All"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/acknowledgeMultiple",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge Multiple"
					]
				}
			}
		},
		{
			"displayName": "Alert Ids",
			"name": "alertIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "alertIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge Multiple"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge Multiple"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge Multiple"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/closeAll",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close All"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"description": "User ID of the user to be used to close the alarms.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close All"
					]
				}
			}
		},
		{
			"displayName": "Category Ids",
			"name": "categoryIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "categoryIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close All"
					]
				}
			}
		},
		{
			"displayName": "Max Date",
			"name": "maxDate",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "maxDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close All"
					]
				}
			}
		},
		{
			"displayName": "Min Date",
			"name": "minDate",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "minDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close All"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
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
				}
			],
			"routing": {
				"send": {
					"property": "scope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close All"
					]
				}
			}
		},
		{
			"displayName": "Team Ids",
			"name": "teamIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "teamIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close All"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/closeMultiple",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close Multiple"
					]
				}
			}
		},
		{
			"displayName": "Alert Ids",
			"name": "alertIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "alertIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close Multiple"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Close Multiple"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close Multiple"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/paged",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Defines the limit of retrieved alert details per request. 1 to 100 are allowed per request.\r\n                Number of alerts could be less if filtered but at least 1.",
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"description": "User ID of the user you want to get alerts for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
					]
				}
			}
		},
		{
			"displayName": "Alert Ids",
			"name": "alertIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "alertIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
					]
				}
			}
		},
		{
			"displayName": "Alerts After ID",
			"name": "alertsAfterId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "alertsAfterId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
					]
				}
			}
		},
		{
			"displayName": "Category Ids",
			"name": "categoryIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "categoryIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
					]
				}
			}
		},
		{
			"displayName": "Show Personal Hidden Categories",
			"name": "showPersonalHiddenCategories",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "showPersonalHiddenCategories",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
					]
				}
			}
		},
		{
			"displayName": "Status Codes",
			"name": "statusCodes",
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
					"name": "4",
					"value": 4
				},
				{
					"name": "8",
					"value": 8
				},
				{
					"name": "16",
					"value": 16
				},
				{
					"name": "32",
					"value": 32
				}
			],
			"routing": {
				"send": {
					"property": "statusCodes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Paged"
					]
				}
			}
		},
		{
			"displayName": "GET /alerts/report",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Report"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"description": "User ID of the user for whom you want a report.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Report"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/undoAcknowledgeMultiple",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Acknowledge Multiple"
					]
				}
			}
		},
		{
			"displayName": "Alert Ids",
			"name": "alertIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "alertIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Acknowledge Multiple"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Acknowledge Multiple"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Acknowledge Multiple"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/undoCloseMultiple",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Close Multiple"
					]
				}
			}
		},
		{
			"displayName": "Alert Ids",
			"name": "alertIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "alertIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Close Multiple"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Close Multiple"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Close Multiple"
					]
				}
			}
		},
		{
			"displayName": "GET /alerts/{alertId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"description": "Id of the requested Alert.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/{alertId}/acknowledge",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"description": "Id to acknowledge an alert.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Acknowledge"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/{alertId}/annotate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Annotate"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"description": "Id of the alert to annotate.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Annotate"
					]
				}
			}
		},
		{
			"displayName": "Annotation Type",
			"name": "annotationType",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "annotationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Annotate"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Annotate"
					]
				}
			}
		},
		{
			"displayName": "Text",
			"name": "text",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Annotate"
					]
				}
			}
		},
		{
			"displayName": "Timestamp",
			"name": "timestamp",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "timestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Annotate"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Annotate"
					]
				}
			}
		},
		{
			"displayName": "GET /alerts/{alertId}/annotations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Annotations"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"description": "Id of the requested Alert.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Annotations"
					]
				}
			}
		},
		{
			"displayName": "GET /alerts/{alertId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Attachments"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"description": "Id of the requested Alert.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Attachments"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/{alertId}/close",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"description": "Id to acknowledge an alert.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Close"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Close"
					]
				}
			}
		},
		{
			"displayName": "GET /alerts/{alertId}/notifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Notifications"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"description": "Id of the requested Alert.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Notifications"
					]
				}
			}
		},
		{
			"displayName": "GET /alerts/{alertId}/overview",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Overview"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"description": "Id of the requested Alert.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"GET Alerts Overview"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/{alertId}/undoAcknowledge",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Acknowledge"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Acknowledge"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Acknowledge"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Acknowledge"
					]
				}
			}
		},
		{
			"displayName": "POST /alerts/{alertId}/undoClose",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Close"
					]
				}
			}
		},
		{
			"displayName": "Alert ID",
			"name": "alertId",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Close"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Close"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerts"
					],
					"operation": [
						"POST Alerts Undo Close"
					]
				}
			}
		},
];
