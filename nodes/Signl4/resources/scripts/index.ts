import type { INodeProperties } from 'n8n-workflow';

export const scriptsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					]
				}
			},
			"options": [
				{
					"name": "GET Scripts Instances",
					"value": "GET Scripts Instances",
					"action": "Returns all script instances of the SIGNL4 team",
					"description": "Returns all script instances in the subscription.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/scripts/instances"
						}
					}
				},
				{
					"name": "POST Scripts Instances",
					"value": "POST Scripts Instances",
					"action": "Creates a new script instance in the in the SIGNL4 team.",
					"description": "Creates a new script instance of the script specified in the request body.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/scripts/instances"
						}
					}
				},
				{
					"name": "DELETE Scripts Instances",
					"value": "DELETE Scripts Instances",
					"action": "Deletes a script instance.",
					"description": "Gets the script instance specified by the passed instance id.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/scripts/instances/{{$parameter[\"instanceId\"]}}"
						}
					}
				},
				{
					"name": "PUT Scripts Instances",
					"value": "PUT Scripts Instances",
					"action": "Updates a given script instance, typically used for updating the configuration of a script.",
					"description": "Updates the specified script instance.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/scripts/instances/{{$parameter[\"instanceId\"]}}"
						}
					}
				},
				{
					"name": "PUT Scripts Instances Data",
					"value": "PUT Scripts Instances Data",
					"action": "Updates custom data of a given script instance which includes its display name.",
					"description": "Updates the specified script instance.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/scripts/instances/{{$parameter[\"instanceId\"]}}/data"
						}
					}
				},
				{
					"name": "POST Scripts Instances Disable",
					"value": "POST Scripts Instances Disable",
					"action": "Disables a given script instance.",
					"description": "Disables a given script instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/scripts/instances/{{$parameter[\"instanceId\"]}}/disable"
						}
					}
				},
				{
					"name": "POST Scripts Instances Enable",
					"value": "POST Scripts Instances Enable",
					"action": "Enables a script instance.",
					"description": "Enables a script instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/scripts/instances/{{$parameter[\"instanceId\"]}}/enable"
						}
					}
				},
				{
					"name": "GET Scripts Inventory",
					"value": "GET Scripts Inventory",
					"action": "Returns all available inventory scripts which can be added to a SIGNL4 subscription.",
					"description": "Returns all available inventory scripts which can be added to a SIGNL4 subscription.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/scripts/inventory"
						}
					}
				},
				{
					"name": "GET Scripts Inventory Parsed",
					"value": "GET Scripts Inventory Parsed",
					"action": "Returns all inventory scripts.",
					"description": "Returns all inventory scripts.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/scripts/inventory/parsed"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /scripts/instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"GET Scripts Instances"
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
						"Scripts"
					],
					"operation": [
						"GET Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /scripts/instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Config",
			"name": "config",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "config",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Custom Script Description",
			"name": "customScriptDescription",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "customScriptDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Custom Script Name",
			"name": "customScriptName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "customScriptName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Event Pattern",
			"name": "eventPattern",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "eventPattern",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "instanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Runtime Information",
			"name": "runtimeInformation",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "runtimeInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Script ID",
			"name": "scriptId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "scriptId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Script Name",
			"name": "scriptName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "scriptName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "subscriptionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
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
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "DELETE /scripts/instances/{instanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"DELETE Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"required": true,
			"description": "Instance Id of script instance to be returned.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"DELETE Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "PUT /scripts/instances/{instanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"required": true,
			"description": "InstanceId of the script to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Config",
			"name": "config",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "config",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Custom Script Description",
			"name": "customScriptDescription",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "customScriptDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Custom Script Name",
			"name": "customScriptName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "customScriptName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Event Pattern",
			"name": "eventPattern",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "eventPattern",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "instanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Runtime Information",
			"name": "runtimeInformation",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "runtimeInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Script ID",
			"name": "scriptId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "scriptId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Script Name",
			"name": "scriptName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "scriptName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "subscriptionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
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
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances"
					]
				}
			}
		},
		{
			"displayName": "PUT /scripts/instances/{instanceId}/data",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances Data"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"required": true,
			"description": "InstanceId of the script to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances Data"
					]
				}
			}
		},
		{
			"displayName": "Custom Script Description",
			"name": "customScriptDescription",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "customScriptDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances Data"
					]
				}
			}
		},
		{
			"displayName": "Custom Script Name",
			"name": "customScriptName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "customScriptName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances Data"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "instanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances Data"
					]
				}
			}
		},
		{
			"displayName": "Script ID",
			"name": "scriptId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "scriptId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"PUT Scripts Instances Data"
					]
				}
			}
		},
		{
			"displayName": "POST /scripts/instances/{instanceId}/disable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances Disable"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"required": true,
			"description": "Id of the instance to be disabled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances Disable"
					]
				}
			}
		},
		{
			"displayName": "POST /scripts/instances/{instanceId}/enable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances Enable"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"required": true,
			"description": "Id of the instance to be enabled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"POST Scripts Instances Enable"
					]
				}
			}
		},
		{
			"displayName": "GET /scripts/inventory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"GET Scripts Inventory"
					]
				}
			}
		},
		{
			"displayName": "GET /scripts/inventory/parsed",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"GET Scripts Inventory Parsed"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scripts"
					],
					"operation": [
						"GET Scripts Inventory Parsed"
					]
				}
			}
		},
];
