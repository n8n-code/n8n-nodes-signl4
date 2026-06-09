import type { INodeProperties } from 'n8n-workflow';

export const teamsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					]
				}
			},
			"options": [
				{
					"name": "GET Subscriptions Teams",
					"value": "GET Subscriptions Teams",
					"action": "Get infos for all teams of the subscription.",
					"description": "Get infos for all teams of the subscription.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/teams"
						}
					}
				},
				{
					"name": "GET Teams",
					"value": "GET Teams",
					"action": "Get infos of all teams.",
					"description": "Get infos of all teams.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/teams"
						}
					}
				},
				{
					"name": "GET Teams Alert Reports",
					"value": "GET Teams Alert Reports",
					"action": "Get information about downloadable alert reports",
					"description": "Get information about downloadable alert reports",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/alertReports"
						}
					}
				},
				{
					"name": "GET Teams Alert Settings",
					"value": "GET Teams Alert Settings",
					"action": "Gets alert settings of a specific team.",
					"description": "Gets alert settings of a specific team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/alertSettings"
						}
					}
				},
				{
					"name": "POST Teams Alert Settings",
					"value": "POST Teams Alert Settings",
					"action": "Sets alert settings of a specific team.",
					"description": "Sets alert settings of a specific team.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/alertSettings"
						}
					}
				},
				{
					"name": "GET Teams Event Sources",
					"value": "GET Teams Event Sources",
					"action": "Gets event sources of a specific team.",
					"description": "Gets event sources of a specific team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/eventSources"
						}
					}
				},
				{
					"name": "PUT Teams Profile",
					"value": "PUT Teams Profile",
					"action": "Updates team profile of a team",
					"description": "Updates team profile of a team",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/profile"
						}
					}
				},
				{
					"name": "GET Teams Setup Progress",
					"value": "GET Teams Setup Progress",
					"action": "Gets setup progress of a specific team.",
					"description": "Gets setup progress of a specific team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/setupProgress"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /subscriptions/{subscriptionId}/teams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Subscriptions Teams"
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
						"Teams"
					],
					"operation": [
						"GET Subscriptions Teams"
					]
				}
			}
		},
		{
			"displayName": "GET /teams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Teams"
					]
				}
			}
		},
		{
			"displayName": "GET /teams/{teamId}/alertReports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Teams Alert Reports"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of team you want to download reports from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Teams Alert Reports"
					]
				}
			}
		},
		{
			"displayName": "GET /teams/{teamId}/alertSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the settings should be retrieved for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{teamId}/alertSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"POST Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the settings should be set for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"POST Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "Filter Action",
			"name": "filterAction",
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
					"property": "filterAction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"POST Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "Filter Mode",
			"name": "filterMode",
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
				}
			],
			"routing": {
				"send": {
					"property": "filterMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"POST Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "Opt Out Mode",
			"name": "optOutMode",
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
					"property": "optOutMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"POST Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "Persistent Notificication Mode",
			"name": "persistentNotificicationMode",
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
				}
			],
			"routing": {
				"send": {
					"property": "persistentNotificicationMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"POST Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "Response Mode",
			"name": "responseMode",
			"type": "options",
			"default": 2,
			"options": [
				{
					"name": "2",
					"value": 2
				},
				{
					"name": "4",
					"value": 4
				}
			],
			"routing": {
				"send": {
					"property": "responseMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"POST Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "Response Time",
			"name": "responseTime",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "responseTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"POST Teams Alert Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /teams/{teamId}/eventSources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Teams Event Sources"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the sources should be retrieved for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Teams Event Sources"
					]
				}
			}
		},
		{
			"displayName": "PUT /teams/{teamId}/profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"PUT Teams Profile"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "Team ID of team which should be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"PUT Teams Profile"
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
						"Teams"
					],
					"operation": [
						"PUT Teams Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /teams/{teamId}/setupProgress",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Teams Setup Progress"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the progress should be retrieved for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams"
					],
					"operation": [
						"GET Teams Setup Progress"
					]
				}
			}
		},
];
