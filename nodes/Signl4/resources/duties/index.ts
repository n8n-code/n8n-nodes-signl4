import type { INodeProperties } from 'n8n-workflow';

export const dutiesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					]
				}
			},
			"options": [
				{
					"name": "GET Teams Duty Reports",
					"value": "GET Teams Duty Reports",
					"action": "Get Information about downloadable reports",
					"description": "Get Information about downloadable reports",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/dutyReports"
						}
					}
				},
				{
					"name": "GET Teams Dutysummary",
					"value": "GET Teams Dutysummary",
					"action": "Get duty assistant info for a team",
					"description": "Get duty assistant info for a team",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/dutysummary"
						}
					}
				},
				{
					"name": "GET Teams Schedules",
					"value": "GET Teams Schedules",
					"action": "Returns information about all duties that belong to the team.",
					"description": "Returns information about all duties that belong to the team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/schedules"
						}
					}
				},
				{
					"name": "POST Teams Schedules",
					"value": "POST Teams Schedules",
					"action": "Create/Update given duty schedule.",
					"description": "Create/Update given duty schedule.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/schedules"
						}
					}
				},
				{
					"name": "POST Teams Schedules Delete Range",
					"value": "POST Teams Schedules Delete Range",
					"action": "Delete duty schedules in range",
					"description": "Delete duty schedules in range",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/schedules/deleteRange"
						}
					}
				},
				{
					"name": "POST Teams Schedules Multiple",
					"value": "POST Teams Schedules Multiple",
					"action": "Save multiple schedules. It is possible to override existing schedules if you wish",
					"description": "Save multiple schedules. It is possible to override existing schedules if you wish",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/schedules/multiple"
						}
					}
				},
				{
					"name": "DELETE Teams Schedules",
					"value": "DELETE Teams Schedules",
					"action": "Delete a specific duty.",
					"description": "Delete a specific duty.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/schedules/{{$parameter[\"dutyId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /teams/{teamId}/dutyReports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Duty Reports"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of team you want to get the duty report file infos for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Duty Reports"
					]
				}
			}
		},
		{
			"displayName": "GET /teams/{teamId}/dutysummary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Dutysummary"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the duty belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Dutysummary"
					]
				}
			}
		},
		{
			"displayName": "Last Two Duties",
			"name": "lastTwoDuties",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "lastTwoDuties",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Dutysummary"
					]
				}
			}
		},
		{
			"displayName": "GET /teams/{teamId}/schedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "Id of the team the schedules user belongs to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "UserId",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "UserId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "Min Date",
			"name": "MinDate",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MinDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"GET Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{teamId}/schedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "Id of the team the duty is to be assigned to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "end",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules"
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
						"Duties"
					],
					"operation": [
						"POST Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "options",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "start",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules"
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
						"Duties"
					],
					"operation": [
						"POST Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{teamId}/schedules/deleteRange",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules Delete Range"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "Team ID you want to delete",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules Delete Range"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "from",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules Delete Range"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "to",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules Delete Range"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{teamId}/schedules/multiple",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules Multiple"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "Team ID to set",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules Multiple"
					]
				}
			}
		},
		{
			"displayName": "Override Existing",
			"name": "overrideExisting",
			"description": "Override or cut existing schedules if set to true.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideExisting",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules Multiple"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"POST Teams Schedules Multiple"
					]
				}
			}
		},
		{
			"displayName": "DELETE /teams/{teamId}/schedules/{dutyId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"DELETE Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the duty belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"DELETE Teams Schedules"
					]
				}
			}
		},
		{
			"displayName": "Duty ID",
			"name": "dutyId",
			"required": true,
			"description": "ID of the duty to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Duties"
					],
					"operation": [
						"DELETE Teams Schedules"
					]
				}
			}
		},
];
